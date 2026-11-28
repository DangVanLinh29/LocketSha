/*
 * Meitu VIP Unlock (Clean Version for Shadowrocket / Surge)
 */

let body = $response.body;
const url = $request.url;

if (!body) {
  $done({});
} else {
  try {
    let obj = JSON.parse(body);

    // 1. Endpoint chi tiết gói VIP (h5 / api)
    if (url.includes("/vip/sub_detail") || url.includes("/vip/vip_show") || url.includes("/vip/user_info")) {
      if (obj.data) {
        obj.data.is_valid_user = 1;
        obj.data.is_expire = 0;
        obj.data.vip_type = 101;
        obj.data.old_vip_type = 4;
        obj.data.sub_type = 8;
        obj.data.sub_biz_type = 1;
        obj.data.sub_name = "VIP Year";
        obj.data.expire_days = -999;
        obj.data.valid_time = 1704067200;     // 2024-01-01
        obj.data.invalid_time = 4102444800;   // 2099-12-31
        obj.data.exchange_vip = 0;
        obj.data.s = 1;
      }
    }

    // 2. Endpoint xác thực tài khoản
    if (url.includes("/account/verify_credentials")) {
      if (obj.data) {
        obj.data.vip_type = 101;
        obj.data.free_trial = 1;
        obj.data.is_vip = true;
      }
    }

    // 3. Endpoint nhóm VIP mới (api-sub.meitu.com)
    if (url.includes("/user/vip_info_by_group")) {
      if (obj.data) {
        obj.data.is_vip = true;
        obj.data.use_vip = true;
        obj.data.have_valid_contract = true;
        obj.data.in_trial_period = false;
        obj.data.valid_time = 1704067200000;
        obj.data.invalid_time = 4102444800000;
        obj.data.vip_type = 1;
      }
    }

    // 4. Endpoint hiển thị thông báo VIP trên giao diện
    if (url.includes("/vip/prompt")) {
      if (obj.data) {
        obj.data.home_prompt = "VIP có hiệu lực đến 2099/12/31";
        obj.data.home_btn_prompt = "";
        obj.data.beautify_prompt = "";
        obj.data.beautify_btn_prompt = "";
      }
    }

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    // Nếu phản hồi không phải JSON hợp lệ, trả về nguyên bản để không gây lỗi mạng
    $done({ body });
  }
}
