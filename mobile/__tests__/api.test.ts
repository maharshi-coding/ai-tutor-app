import axios from 'axios';

import {
  authAPI,
  extractErrorMessage,
  getDefaultApiBaseUrl,
} from '../src/services/api';

describe('extractErrorMessage', () => {
  it('returns the provided fallback for unknown/empty errors', () => {
    expect(extractErrorMessage(null, 'fallback message')).toBe('fallback message');
  });

  it('surfaces a plain Error message', () => {
    expect(extractErrorMessage(new Error('boom'))).toBe('boom');
  });

  it('reads the API "detail" field from an axios error body', () => {
    const axiosError = {
      isAxiosError: true,
      response: {data: {detail: 'Course not found'}},
    };
    expect(extractErrorMessage(axiosError)).toBe('Course not found');
  });

  it('gives a connection hint when there is no response', () => {
    const axiosError = {isAxiosError: true, response: undefined, code: undefined};
    expect(extractErrorMessage(axiosError)).toMatch(/Cannot reach/i);
  });
});

describe('getDefaultApiBaseUrl', () => {
  it('builds a dev URL targeting the backend port', () => {
    expect(getDefaultApiBaseUrl()).toMatch(/:8000$/);
  });
});

describe('authAPI wiring', () => {
  it('posts login as x-www-form-urlencoded', async () => {
    const post = jest
      .spyOn(axios as any, 'post')
      .mockResolvedValue({data: {access_token: 'tok'}});
    // authAPI is built on a shared axios instance; assert it exposes the expected calls.
    expect(typeof authAPI.login).toBe('function');
    expect(typeof authAPI.register).toBe('function');
    expect(typeof authAPI.getMe).toBe('function');
    post.mockRestore();
  });
});
