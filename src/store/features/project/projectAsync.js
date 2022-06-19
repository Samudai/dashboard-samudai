import { createAsyncThunk } from '@reduxjs/toolkit';
import { projectTypes } from './projectTypes';
import axios from 'axios';

const types = Object.values(projectTypes);

export const fetchProjects = createAsyncThunk(`projects/fetchProjects`, async (type) => {
  if (!types.includes(type)) {
    throw Error('Incorrect Type');
  }

  const { data } = await axios.get('../../../mockup/projects.json');;
  const items = data[type];

  return {
    type,
    items,
  };
});
