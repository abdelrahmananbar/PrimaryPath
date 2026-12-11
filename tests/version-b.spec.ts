import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

// Version B (the heuristic fixes). Each test opens the app with ?v=b, as a tester's link would.
const button = (page: Page, name: string | RegExp, exact = false) => page.getByRole('button', { name, exact }).first()
const dialogButton = (page: Page, name: string) => page.getByRole('dialog').getByRole('button', { name })

test('version can be chosen on the login page and survives logging in', async ({ page }) => {
  await page.goto('/#/')
  await button(page, 'Version 2 · improved').click()
  await button(page, 'Teacher').click()
  await button(page, 'Log in').click()
  await expect(page.getByRole('combobox', { name: /Search pupils/ })).toBeVisible()
})

test('publish is blocked until every grade and note is confirmed, with links to fix it', async ({ page }) => {
  await page.goto('/?v=b#/t/grade/publish')
  await expect(button(page, 'Publish results')).toBeDisabled()
  await expect(page.getByText(/answers confirmed\. Still to do: Q4/)).toBeVisible()

  // Grades: bulk-confirm with the keyboard, then the one creative answer by hand.
  await page.goto('/?v=b#/t/grade/grades')
  await page.keyboard.press('a')
  await button(page, 'Open').click()
  await dialogButton(page, 'Save grade').click()
  for (const q of ['5', '6', '7', '8', '9']) {
    await page.keyboard.press(q)
    await page.keyboard.press('a')
  }
  await expect(page.getByText('All 9 questions confirmed.')).toBeVisible()

  await page.goto('/?v=b#/t/grade/scans')
  await button(page, 'Looks right').click()
  await page.goto('/?v=b#/t/grade/feedback')
  await button(page, /Keep all \d+ remaining/).click()

  await page.goto('/?v=b#/t/grade/publish')
  await expect(page.getByText('All 234 answers confirmed')).toBeVisible()
  await expect(button(page, 'Publish results')).toBeEnabled()
})

test('leaving grades with unconfirmed questions asks first', async ({ page }) => {
  await page.goto('/?v=b#/t/grade/grades')
  await button(page, 'Next: Gaps and red flags').click()
  await expect(page.getByRole('dialog')).toContainText('Some grades are not confirmed yet')
  await dialogButton(page, 'Cancel').click()
  await expect(page).toHaveURL(/grade\/grades$/)
})

test('header search shows matching pupils while typing', async ({ page }) => {
  await page.goto('/?v=b#/t')
  await expect(page.getByRole('heading', { name: 'Good morning, Ms. Salma' })).toBeVisible()
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('combobox', { name: /Search pupils/ })).toBeFocused()
  await page.keyboard.type('lin')
  await expect(page.getByRole('option', { name: /Lina A\./ })).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/t\/classes\/lina$/)
})

test('marking an alert resolved can be undone', async ({ page }) => {
  await page.goto('/?v=b#/t/alerts/youssef')
  await button(page, 'Mark as resolved').click()
  await expect(page.getByText('No open alerts')).toBeHidden()
  await page.getByRole('status').getByRole('button', { name: 'Undo' }).click()
  await expect(page.getByText('Grades dropping in Maths and Science')).toBeVisible()
})

test('student sees why Send is locked and can undo removing a page', async ({ page }) => {
  await page.goto('/?v=b#/s/check')
  await button(page, 'Remove').click()
  await button(page, 'Bring it back').click()
  await expect(page.getByRole('heading', { name: 'Page 2' })).toBeVisible()
  await button(page, 'Send to your teacher').click()
  await expect(page.getByText('Tick 3 more boxes to send.')).toBeVisible()
})

test('version A keeps the original behaviour', async ({ page }) => {
  await page.goto('/?v=a#/t/grade/publish')
  await expect(button(page, 'Publish results')).toBeEnabled()
  await expect(page.getByRole('combobox', { name: /Search pupils/ })).toHaveCount(0)
})
