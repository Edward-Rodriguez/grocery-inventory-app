const deleteDialogs = [...document.querySelectorAll('dialog')];
const activeDialog = deleteDialogs.find(
  (dialog) =>
    dialog.dataset.autoOpen === 'true' && dialog.dataset.active === 'true',
);
if (activeDialog) activeDialog.showModal();
