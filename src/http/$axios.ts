import axios from 'axios';

export const $get = axios.create({
  method: 'GET',
  headers: {
    "Access-Control-Allow-Origin": "*"
  }
});
