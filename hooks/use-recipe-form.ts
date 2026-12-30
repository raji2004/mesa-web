import { useDeleteDraft, useDraft, useSaveDraft } from '@/hooks/use-drafts';
import { useFormFields } from '@/hooks/use-form-fields';
import { useCreateRecipe } from '@/hooks/use-recipes';
import { useValidator } from '@/hooks/use-validator';
import { emptyRecipe, fromDraftPayload, toDraftPayload, toRecipeInput } from '@/lib/recipe-form';
import { recipeSchema } from '@/lib/schemas/recipe.schema';
import { searchParams } from '@/lib/search-params';
import { useRouter } from 'next/navigation';
import { useQueryState } from 'nuqs';
import * as React from 'react';

export function useRecipeForm() {
  const router = useRouter();
  const { form, setForm, setFormFields } = useFormFields(emptyRecipe);
  const { errors, validate } = useValidator({ store: form, schema: recipeSchema });
  // The URL's `draft` is the draft being written.
  const [draftParam, setDraftParam] = useQueryState('draft', searchParams.draft);
  const draftId = draftParam ?? undefined;
  const draft = useDraft(draftId);
  // What the form was last filled from, so that happens once and edits are kept.
  const [loaded, setLoaded] = React.useState<string>();
  // The form as last saved; any edit since makes a different object.
  const [saved, setSaved] = React.useState<typeof form>();
  const saving = React.useRef(form);

  // Filled while rendering, as React advises for state that follows a changed input.
  if (draftId && draft.data?.id === draftId && loaded !== draftId) {
    setLoaded(draftId);
    setForm(fromDraftPayload(draft.data.payload));
  } else if (!draftId && loaded) {
    // "Write recipe" was chosen while a draft was open.
    setLoaded(undefined);
    setForm(emptyRecipe);
  }

  const removeDraft = useDeleteDraft();
  const save = useSaveDraft((id) => {
    setLoaded(id);
    setSaved(saving.current);
    void setDraftParam(id);
  });

  const create = useCreateRecipe(() => {
    if (draftId) removeDraft.submit(draftId);
    router.push('/explore');
  });
  const post = () => {
    if (!validate() || create.isPending) return;
    create.submit(toRecipeInput(form));
  };
  const saveDraft = () => {
    if (save.isPending) return;
    saving.current = form;
    save.submit({ id: draftId, payload: toDraftPayload(form) });
  };

  return {
    form,
    setFormFields,
    errors,
    post,
    isPosting: create.isPending,
    error: create.error,
    saveDraft,
    isSaving: save.isPending,
    isSaved: saved === form,
    // Once the form holds the draft, a failed re-read of it no longer matters.
    draftError: save.error ?? (loaded === draftId ? undefined : draft.error),
    // Nothing to keep until something has been filled in.
    canSave: form !== emptyRecipe,
  };
}
