import { test, expect, Page } from '@playwright/test';

const TEST_EMAIL = 'miguel.torres99@outlook.com';
const TEST_PASSWORD = 'admin2026';

async function login(page: Page) {
  await page.goto('/login');
  await page.getByLabel('Email').fill(TEST_EMAIL);
  await page.getByLabel('Contraseña').fill(TEST_PASSWORD);
  await page.getByRole('button', { name: /iniciar sesión/i }).click();
  await page.waitForURL(/\/(admin|dashboard)/, { timeout: 15000 });
}

async function loginAndGoTo(page: Page, path: string) {
  await login(page);
  if (!page.url().includes('/admin')) {
    test.skip();
    return;
  }
  await page.goto(path);
  await page.waitForTimeout(3000);
}

test.describe('Login y Dashboard', () => {

  test('Login exitoso redirige al dashboard admin', async ({ page }) => {
    await login(page);
    expect(page.url()).toContain('/admin');
    await expect(page.getByText(/hola/i).first()).toBeVisible();
  });

  test('Dashboard muestra las tarjetas de stats', async ({ page }) => {
    await login(page);
    await expect(page.getByText('Total Libros')).toBeVisible();
    await expect(page.getByText('Disponibles').first()).toBeVisible();
    await expect(page.getByText('Préstamos Vencidos')).toBeVisible();
  });
});

test.describe('Gestión de Libros', () => {

  test('Lista de libros carga con filtros', async ({ page }) => {
    await loginAndGoTo(page, '/admin/books');

    await expect(page.getByText('Gestionar Libros').first()).toBeVisible();
    await expect(page.getByPlaceholder(/buscar por título/i)).toBeVisible();
    await expect(page.getByText(/libros? encontrados?/i)).toBeVisible();
  });

  test('Búsqueda de libro inexistente muestra 0 resultados', async ({ page }) => {
    await loginAndGoTo(page, '/admin/books');

    await page.getByPlaceholder(/buscar/i).fill('xyznoexiste99999');
    await page.waitForTimeout(500);
    await expect(page.getByText('0 libros encontrados')).toBeVisible();
  });

  test('Formulario crear libro tiene todos los campos', async ({ page }) => {
    await loginAndGoTo(page, '/admin/books/create');

    await expect(page.getByText('Agregar Libro').first()).toBeVisible();
    await expect(page.getByLabel('Título *')).toBeVisible();
    await expect(page.getByLabel('Autor *')).toBeVisible();
    await expect(page.getByLabel('ISBN *')).toBeVisible();
    await expect(page.getByLabel('Descripción *')).toBeVisible();
    await expect(page.getByLabel('Cantidad *')).toBeVisible();
    await expect(page.getByText(/arrastra o haz clic/i)).toBeVisible();
  });

  test('Formulario valida campos requeridos', async ({ page }) => {
    await loginAndGoTo(page, '/admin/books/create');

    const crearBtn = page.getByRole('button', { name: /crear libro/i });
    await crearBtn.scrollIntoViewIfNeeded();
    await crearBtn.click();
    await page.waitForTimeout(500);

    await expect(page.getByText('El título es requerido')).toBeVisible();
    await expect(page.getByText('El autor es requerido')).toBeVisible();
    await expect(page.getByText('El ISBN es requerido')).toBeVisible();
    await expect(page.getByText('La descripción es requerida')).toBeVisible();
  });
});

test.describe('Libros Vencidos', () => {

  test('Página de vencidos carga correctamente', async ({ page }) => {
    await loginAndGoTo(page, '/admin/overdue');

    await expect(page.getByText('Libros Vencidos').first()).toBeVisible();
    const text = await page.locator('body').textContent();
    expect(text).toMatch(/préstamo|al día/i);
  });
});

test.describe('Usuarios', () => {

  test('Página de usuarios muestra listado', async ({ page }) => {
    await loginAndGoTo(page, '/admin/users');

    await expect(page.getByText('Usuarios').first()).toBeVisible();
    await expect(page.getByText(/usuarios? registrados?/i)).toBeVisible();
    await expect(page.getByText(TEST_EMAIL).first()).toBeVisible();
  });
});

test.describe('Páginas de usuario', () => {

  test('Catálogo de libros carga', async ({ page }) => {
    await login(page);
    await page.goto('/catalog');
    await page.waitForTimeout(3000);

    await expect(page.getByText(/catálogo/i).first()).toBeVisible();
  });

  test('Mis Libros carga', async ({ page }) => {
    await login(page);
    await page.goto('/my-books');
    await page.waitForTimeout(3000);

    await expect(page.getByText(/mis libros/i).first()).toBeVisible();
  });

  test('Perfil muestra datos del usuario', async ({ page }) => {
    await login(page);
    await page.goto('/profile');
    await page.waitForTimeout(3000);

    await expect(page.getByText(/mi perfil/i).first()).toBeVisible();
    await expect(page.getByText(TEST_EMAIL).first()).toBeVisible();
  });
});

test.describe('Navegación y Logout', () => {

  test('Sidebar muestra menú admin', async ({ page }) => {
    await login(page);
    if (!page.url().includes('/admin')) { test.skip(); return; }

    await expect(page.getByText('Dashboard').first()).toBeVisible();
    await expect(page.getByText('Gestionar Libros').first()).toBeVisible();
    await expect(page.getByText('Libros Vencidos').first()).toBeVisible();
  });

  test('Logout redirige a login', async ({ page }) => {
    await login(page);

    // Click Salir button in sidebar footer
    await page.getByRole('button', { name: /salir/i }).first().click();

    await page.waitForURL('/login', { timeout: 10000 });
    await expect(page).toHaveURL('/login');
  });
});
