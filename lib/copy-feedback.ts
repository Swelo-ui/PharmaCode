export function shouldShowCopyToast(selection: string, editable: boolean): boolean {
  return !editable && selection.trim().length >= 2;
}
