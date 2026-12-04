import * as db from '../db/queries.js';

async function getCategories(req, res) {
  const categories = await getCategoriesAndProductCount();
  const unCategorizedItems = await db.getUncategorizedItems();

  res.render('manageCategories', {
    title: 'Manage Categories',
    categories: categories,
    unCategorized: unCategorizedItems,
  });
}

async function getCategoriesAndProductCount() {
  const categories = await db.getAllCategories();

  for (const category of categories) {
    const count = (await db.getCategoryProductCount(category.id)).count;
    category.productCount = Number(count);
  }

  return categories;
}

async function addNewCategory(req, res) {
  const { category } = req.body;
  await db.addCategory(category);
  res.redirect('/categories/manage');
}

async function deleteCategory(req, res) {
  const { categoryId } = req.params;
  const { adminPassword } = req.body;

  if (!adminPassword || adminPassword.trim() !== process.env.ADMINPASSWORD) {
    const categories = await getCategoriesAndProductCount();
    const unCategorizedItems = await db.getUncategorizedItems();

    return res.render('manageCategories', {
      title: 'Manage Categories',
      openDeleteDialog: true,
      passwordError: true,
      deleteErrorCategoryId: Number(categoryId),
      categories: categories,
      unCategorized: unCategorizedItems,
    });
  } else {
    await db.deleteCategoryById(categoryId);
    return res.redirect('/categories/manage');
  }
}

export { getCategories, deleteCategory, addNewCategory };
