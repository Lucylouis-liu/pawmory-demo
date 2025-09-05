import { homeData } from './data';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockRequest({ url, method = 'GET', data = {} }) {
  await delay(200);
  if (url === '/home' && method === 'GET') {
    return { statusCode: 200, data: homeData };
  }
  if (url === '/shortcuts' && method === 'GET') {
    return { statusCode: 200, data: homeData.shortcuts };
  }
  if (url === '/operation-cards' && method === 'GET') {
    return { statusCode: 200, data: homeData.operationCards };
  }
  return { statusCode: 404, data: { message: '未找到对应的模拟接口' } };
}
