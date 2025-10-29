/**
 * Export Service - Export to multiple formats
 */

import {Project, Scene} from '../database';
import {writeFile, getExportsPath, ensureDirectoryExists, generateUniqueFileName} from '../utils/fileUtils';
import Share from 'react-native-share';

class ExportService {
  async exportToMarkdown(project: Project, scenes: Scene[]): Promise<string> {
    let markdown = `# ${project.title}\n\n`;
    markdown += `**Type:** ${project.type}\n`;
    markdown += `**Word Count:** ${project.wordCount}\n\n`;
    markdown += '---\n\n';

    for (const scene of scenes) {
      markdown += `## ${scene.title}\n\n`;
      markdown += `${scene.content}\n\n`;
      markdown += '---\n\n';
    }

    const exportsPath = await this.ensureExportDirectory();
    const fileName = generateUniqueFileName(project.title, 'md');
    const filePath = `${exportsPath}/${fileName}`;

    await writeFile(filePath, markdown);

    return filePath;
  }

  async exportToJSON(project: Project, scenes: Scene[]): Promise<string> {
    const data = {
      project: {
        id: project.id,
        title: project.title,
        type: project.type,
        wordCount: project.wordCount,
        createdAt: project.createdAt.getTime(),
        updatedAt: project.updatedAt.getTime(),
      },
      scenes: scenes.map(scene => ({
        id: scene.id,
        title: scene.title,
        content: scene.content,
        order: scene.order,
        status: scene.status,
        wordCount: scene.wordCount,
        createdAt: scene.createdAt.getTime(),
        updatedAt: scene.updatedAt.getTime(),
      })),
    };

    const json = JSON.stringify(data, null, 2);

    const exportsPath = await this.ensureExportDirectory();
    const fileName = generateUniqueFileName(project.title, 'json');
    const filePath = `${exportsPath}/${fileName}`;

    await writeFile(filePath, json);

    return filePath;
  }

  async exportToPlainText(project: Project, scenes: Scene[]): Promise<string> {
    let text = `${project.title}\n`;
    text += `${'='.repeat(project.title.length)}\n\n`;

    for (const scene of scenes) {
      text += `${scene.title}\n`;
      text += `${'-'.repeat(scene.title.length)}\n\n`;
      text += `${scene.content}\n\n\n`;
    }

    const exportsPath = await this.ensureExportDirectory();
    const fileName = generateUniqueFileName(project.title, 'txt');
    const filePath = `${exportsPath}/${fileName}`;

    await writeFile(filePath, text);

    return filePath;
  }

  async shareFile(filePath: string, mimeType: string): Promise<void> {
    try {
      await Share.open({
        url: `file://${filePath}`,
        type: mimeType,
        failOnCancel: false,
      });
    } catch (error) {
      console.error('Failed to share file:', error);
      throw error;
    }
  }

  private async ensureExportDirectory(): Promise<string> {
    const exportsPath = getExportsPath();
    await ensureDirectoryExists(exportsPath);
    return exportsPath;
  }
}

export const exportService = new ExportService();
