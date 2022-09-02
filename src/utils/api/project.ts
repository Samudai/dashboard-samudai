import axios from 'axios';
import { IProject } from 'root/@types/Project';

export class ProjectApi {
  static async getAll() {
    // simulation backend response
    const { data } = await axios.get<IProject[]>('/mockup/user/projects.json');
    if (!Array.isArray(data)) {
      throw Error('Not exist');
    }
    return data;
  }

  static async getOne(id: string) {
    // simulation backend response
    const { data } = await axios.get<IProject[]>('/mockup/user/projects.json');
    const project = data.find((project) => project.id === id);
    if (!project) {
      throw Error('Not exist');
    }
    return project;
  }

  static async create() {}
  static async update() {}
}
