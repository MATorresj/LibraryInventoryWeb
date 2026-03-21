import { test, expect } from '@playwright/test';

test.describe('Páginas de Autenticación', () => {

  test('Login page se carga correctamente', async ({ page }) => {
    await page.goto('/login');

    await expect(page.getByText('Biblioteca').first()).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Contraseña')).toBeVisible();
    await expect(page.getByRole('button', { name: /iniciar sesión/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /google/i })).toBeVisible();
    await expect(page.getByText('¿No tienes cuenta?')).toBeVisible();
  });

  test('Login muestra errores de validación con campos vacíos', async ({ page }) => {
    await page.goto('/login');

    await page.getByRole('button', { name: /iniciar sesión/i }).click();

    await expect(page.getByText('El email es requerido')).toBeVisible();
    await expect(page.getByText('La contraseña es requerida')).toBeVisible();
  });

  test('Login muestra error con email inválido', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('Email').fill('correo-invalido');
    await page.getByLabel('Contraseña').fill('123456');
    await page.getByRole('button', { name: /iniciar sesión/i }).click();

    await expect(page.getByText('Debe ser un email válido')).toBeVisible();
  });

  test('Login muestra error con contraseña corta', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('Email').fill('test@test.com');
    await page.getByLabel('Contraseña').fill('123');
    await page.getByRole('button', { name: /iniciar sesión/i }).click();

    await expect(page.getByText('La contraseña debe tener al menos 6 caracteres')).toBeVisible();
  });

  test('Navega a Register desde Login', async ({ page }) => {
    await page.goto('/login');

    await page.getByText('Regístrate').click();
    await expect(page).toHaveURL('/register');
    await expect(page.getByRole('heading', { name: 'Crear Cuenta' })).toBeVisible();
  });

  test('Navega a Forgot Password desde Login', async ({ page }) => {
    await page.goto('/login');

    await page.getByText('¿Olvidaste tu contraseña?').click();
    await expect(page).toHaveURL('/forgot-password');
    await expect(page.getByText('Recuperar Contraseña')).toBeVisible();
  });

  test('Register page se carga correctamente', async ({ page }) => {
    await page.goto('/register');

    await expect(page.getByRole('heading', { name: 'Crear Cuenta' })).toBeVisible();
    await expect(page.getByLabel('Nombre completo')).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Contraseña', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Confirmar contraseña')).toBeVisible();
    await expect(page.getByRole('button', { name: /crear cuenta/i })).toBeVisible();
  });

  test('Register muestra errores de validación', async ({ page }) => {
    await page.goto('/register');

    await page.getByRole('button', { name: /crear cuenta/i }).click();

    await expect(page.getByText('El nombre es requerido')).toBeVisible();
    await expect(page.getByText('El email es requerido')).toBeVisible();
  });

  test('Register valida que contraseñas coincidan', async ({ page }) => {
    await page.goto('/register');

    await page.getByLabel('Nombre completo').fill('Test User');
    await page.getByLabel('Email').fill('test@test.com');
    await page.getByLabel('Contraseña', { exact: true }).fill('password123');
    await page.getByLabel('Confirmar contraseña').fill('diferente456');
    await page.getByRole('button', { name: /crear cuenta/i }).click();

    await expect(page.getByText('Las contraseñas no coinciden')).toBeVisible();
  });

  test('Forgot Password page se carga correctamente', async ({ page }) => {
    await page.goto('/forgot-password');

    await expect(page.getByText('Recuperar Contraseña')).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByRole('button', { name: /enviar enlace/i })).toBeVisible();
    await expect(page.getByText('Volver al inicio de sesión')).toBeVisible();
  });

  test('Rutas protegidas redirigen a login', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL('/login');

    await page.goto('/dashboard');
    await expect(page).toHaveURL('/login');

    await page.goto('/catalog');
    await expect(page).toHaveURL('/login');

    await page.goto('/my-books');
    await expect(page).toHaveURL('/login');
  });

  test('Ruta raíz redirige a login', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/login');
  });

  test('Ruta inexistente redirige a login', async ({ page }) => {
    await page.goto('/ruta-que-no-existe');
    await expect(page).toHaveURL('/login');
  });
});
