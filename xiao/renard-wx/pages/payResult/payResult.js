var util = require('../../utils/util.js');
var api = require('../../config/api.js');

var app = getApp();
Page({
  data: {
    status: false,
    orderId: 0
  },
  onLoad: function(options) {
    // 页面初始化 options为页面跳转所带来的参数
    this.setData({
      orderId: options.orderId,
      status: options.status === '1' ? true : false
    })
  },
  onReady: function() {

  },
  onShow: function() {
    // 页面显示

  },
  onHide: function() {
    // 页面隐藏

  },
  onUnload: function() {
    // 页面关闭

  },
  payOrder() {
    let that = this;
    // 假支付：调用后端假支付接口
    console.log("假支付：调用后端假支付接口");
    util.request(api.OrderFakePay, {
      orderId: that.data.orderId
    }, 'POST').then(res => {
      if (res.errno === 0) {
        console.log("假支付成功");
        wx.showToast({
          title: '支付成功',
          icon: 'success',
          duration: 1500
        });
        that.setData({
          status: true
        });
      } else {
        util.showErrorToast(res.errmsg);
      }
    }).catch(err => {
      util.showErrorToast('支付失败');
    });
  }
})