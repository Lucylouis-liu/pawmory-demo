import { request } from '../../utils/request';

Page({
  data: {
    shortcuts: [],
    visibleCards: [],
    allCards: [],
    pageSize: 8,
    pageIndex: 0,
    loading: false,
    hasMore: true,
    loadedOnce: false
  },

  async onLoad() {
    const res = await request({ url: '/home', method: 'GET' });
    const shortcuts = res?.data?.shortcuts || [];
    const allCards = res?.data?.operationCards || [];
    this.setData({ shortcuts, allCards }, () => {
      this.appendNextPage();
    });
  },

  onReachBottom() {
    this.appendNextPage();
  },

  appendNextPage() {
    if (this.data.loading || !this.data.hasMore) return;
    this.setData({ loading: true });
    const { pageIndex, pageSize, allCards, visibleCards } = this.data;
    const start = pageIndex * pageSize;
    const next = allCards.slice(start, start + pageSize);
    const newList = visibleCards.concat(next);
    const hasMore = newList.length < allCards.length;
    this.setData({
      visibleCards: newList,
      pageIndex: pageIndex + 1,
      hasMore,
      loading: false,
      loadedOnce: true
    });
  },

  onTapShortcut(e) {
    const code = e.currentTarget.dataset.code;
    wx.showToast({ title: `点击：${code}`, icon: 'none' });
  },

  onTapCard(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({ title: `查看卡片 ${id}`, icon: 'none' });
  }
});
