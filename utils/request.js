import { config } from './config';
import { mockRequest } from '../mock/index';

export function request({ url, method = 'GET', data = {}, headers = {} }) {
  if (config.useMock) {
    return mockRequest({ url, method, data });
  }
  return new Promise((resolve) => {
    wx.request({
      url: `${config.baseURL}${url}`,
      method,
      data,
      header: headers,
      timeout: config.timeout,
      success(res) { resolve(res); },
      fail(err) { resolve({ statusCode: 500, data: { message: err.errMsg } }); }
    });
  });
}
