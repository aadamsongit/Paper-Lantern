import { test, expect, type Page } from "@playwright/test";
import { resetDatabase } from "./db";

const sidebar = (page: Page) => page.getByRole("navigation", { name: "Modes" });

async function createMode(page: Page, name: string) {
  const input = page.getByLabel("New mode");
  await input.fill(name);
  await input.press("Enter");
  await expect(sidebar(page).getByText(name, { exact: true })).toBeVisible();
}

async function lightMode(page: Page, name: string) {
  await sidebar(page).getByRole("button", { name, exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
}

async function addProject(page: Page, title: string) {
  await page.getByLabel("New project").fill(title);
  await page.getByRole("button", { name: "+ Add project" }).click();
  await expect(page.getByRole("heading", { level: 3, name: title })).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  resetDatabase();
  await page.goto("/dashboard");
});

test.describe("002 create mode", () => {
  test("creates a mode with a valid name and shows it in the list", async ({ page }) => {
    await createMode(page, "Developer / Code");
  });

  test("does not create a mode when the name field is empty", async ({ page }) => {
    await page.getByLabel("New mode").press("Enter");
    await page.reload();
    await expect(sidebar(page).getByRole("listitem")).toHaveCount(0);
  });

  test("resets the form after a successful submission", async ({ page }) => {
    await createMode(page, "Art");
    await expect(page.getByLabel("New mode")).toHaveValue("");
  });
});

test.describe("004 set current mode", () => {
  test("sets a mode as current and shows it as active", async ({ page }) => {
    await createMode(page, "Art");
    await lightMode(page, "Art");
    await expect(sidebar(page).locator('[aria-current="true"]')).toHaveText("Art");
  });

  test("setting a new mode as current deactivates the previous one", async ({ page }) => {
    await createMode(page, "Art");
    await createMode(page, "Writing");
    await lightMode(page, "Art");
    await lightMode(page, "Writing");
    await expect(sidebar(page).getByRole("button", { name: "Art", exact: true })).toBeVisible();
  });

  test("only one mode is current at a time across multiple modes", async ({ page }) => {
    for (const name of ["Art", "Writing", "Admin"]) await createMode(page, name);
    await lightMode(page, "Writing");
    await lightMode(page, "Admin");
    await expect(sidebar(page).locator('[aria-current="true"]')).toHaveCount(1);
    await expect(sidebar(page).locator('[aria-current="true"]')).toHaveText("Admin");
  });
});

test.describe("003 create project", () => {
  test("creates a project with a title and an assigned mode", async ({ page }) => {
    await createMode(page, "Developer / Code");
    await lightMode(page, "Developer / Code");
    await addProject(page, "Paper Lantern");
  });

  test("does not create a project when title is empty", async ({ page }) => {
    await createMode(page, "Art");
    await lightMode(page, "Art");
    await page.getByRole("button", { name: "+ Add project" }).click();
    await page.reload();
    await expect(page.getByText("No projects in this mode yet.")).toBeVisible();
  });

  test("does not create a project when no mode is selected", async ({ page }) => {
    await createMode(page, "Art");
    await expect(page.getByLabel("New project")).toHaveCount(0);
  });

  test("new project appears under the correct mode after creation", async ({ page }) => {
    await createMode(page, "Art");
    await createMode(page, "Writing");
    await lightMode(page, "Art");
    await addProject(page, "Sketchbook");
    await lightMode(page, "Writing");
    await expect(page.getByRole("heading", { level: 3, name: "Sketchbook" })).toHaveCount(0);
    await lightMode(page, "Art");
    await expect(page.getByRole("heading", { level: 3, name: "Sketchbook" })).toBeVisible();
  });
});

test.describe("005 view mode projects", () => {
  test("shows the current mode name on the dashboard", async ({ page }) => {
    await createMode(page, "Developer / Code");
    await lightMode(page, "Developer / Code");
  });

  test("shows projects belonging to the current mode", async ({ page }) => {
    await createMode(page, "Developer / Code");
    await lightMode(page, "Developer / Code");
    await addProject(page, "Paper Lantern");
    await addProject(page, "Hashle");
    await expect(page.getByRole("heading", { level: 3 })).toHaveCount(2);
  });

  test("shows an empty state when no mode is set as current", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1, name: "No mode is lit" })).toBeVisible();
  });

  test("shows a no-projects state when the current mode has no projects", async ({ page }) => {
    await createMode(page, "Art");
    await lightMode(page, "Art");
    await expect(page.getByText("No projects in this mode yet.")).toBeVisible();
  });

  test("does not show projects from non-current modes", async ({ page }) => {
    await createMode(page, "Art");
    await createMode(page, "Writing");
    await lightMode(page, "Writing");
    await addProject(page, "Novel draft");
    await lightMode(page, "Art");
    await expect(page.getByRole("heading", { level: 3, name: "Novel draft" })).toHaveCount(0);
  });
});
