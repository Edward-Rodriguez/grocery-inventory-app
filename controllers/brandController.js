import * as db from '../db/queries.js';

async function getBrands(req, res) {
  const brands = await getBrandsData();

  res.render('manageBrands', {
    title: 'Manage Brands',
    brands: brands,
  });
}

async function getBrandsData() {
  const brands = await db.getAllBrands();

  for (const brand of brands) {
    const count = (await db.getBrandProductCount(brand.id)).count;
    brand.productCount = Number(count);
  }

  return brands;
}

async function addNewBrand(req, res) {
  const { brand } = req.body;
  await db.addBrand(brand);
  res.redirect('/brands/manage');
}

async function deleteBrand(req, res) {
  const { brandId } = req.params;
  const { adminPassword } = req.body;

  if (!adminPassword || adminPassword.trim() !== process.env.ADMINPASSWORD) {
    const brands = await getBrandsData();
    return res.render('manageBrands', {
      title: 'Manage Brands',
      openDeleteDialog: true,
      passwordError: true,
      deleteErrorBrandId: Number(brandId),
      brands: brands,
    });
  } else {
    await db.deleteBrandById(brandId);
    return res.redirect('/brands/manage');
  }
}

export { getBrands, deleteBrand, addNewBrand };
