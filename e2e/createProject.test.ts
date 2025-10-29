/**
 * E2E Test: Create Project Flow
 */

describe('Create Project', () => {
  beforeAll(async () => {
    await device.launchApp({
      newInstance: true,
      permissions: {notifications: 'YES'},
    });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should show splash screen and navigate to library', async () => {
    // Wait for splash screen to complete
    await waitFor(element(by.text('Library')))
      .toBeVisible()
      .withTimeout(3000);
  });

  it('should show empty state when no projects exist', async () => {
    await expect(element(by.text('No Projects Yet'))).toBeVisible();
    await expect(element(by.text('Tap the + button to create your first project'))).toBeVisible();
  });

  it('should create a new project', async () => {
    // Tap the + button
    await element(by.label('Create new project')).tap();

    // Should navigate to editor
    await waitFor(element(by.text('New Project')))
      .toBeVisible()
      .withTimeout(2000);

    // Editor should be visible
    await expect(element(by.text('0 words'))).toBeVisible();
  });

  it('should allow writing content in editor', async () => {
    // Create project
    await element(by.label('Create new project')).tap();
    await waitFor(element(by.text('New Project'))).toBeVisible();

    // Type some content
    const testContent = 'This is a test story. Once upon a time...';
    await element(by.label('editor')).typeText(testContent);

    // Word count should update
    await waitFor(element(by.text('8 words')))
      .toBeVisible()
      .withTimeout(3000); // Wait for auto-save
  });

  it('should navigate back to library and show project', async () => {
    // Create and write in project
    await element(by.label('Create new project')).tap();
    await waitFor(element(by.text('New Project'))).toBeVisible();
    await element(by.label('editor')).typeText('Test content');

    // Go back
    await element(by.label('Go back')).tap();

    // Should see project in library
    await expect(element(by.text('New Project'))).toBeVisible();
  });

  it('should create multiple scenes', async () => {
    // Create project
    await element(by.label('Create new project')).tap();
    await waitFor(element(by.text('Scene 1'))).toBeVisible();

    // Add a new scene
    await element(by.text('+')).tap();

    // Should show Scene 2
    await expect(element(by.text('Scene 2'))).toBeVisible();

    // Can switch between scenes
    await element(by.text('Scene 1')).tap();
    await expect(element(by.text('Scene 1'))).toBeVisible();
  });

  it('should persist data after restart', async () => {
    // Create project with content
    await element(by.label('Create new project')).tap();
    await element(by.label('editor')).typeText('Persistent content');
    await element(by.label('Go back')).tap();

    // Reload app
    await device.reloadReactNative();

    // Project should still be visible
    await expect(element(by.text('New Project'))).toBeVisible();

    // Open project and verify content
    await element(by.text('New Project')).tap();
    await expect(element(by.text('Persistent content'))).toBeVisible();
  });
});
