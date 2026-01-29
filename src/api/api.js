import request from "@/libs/utils.request";

/** 调用自定义axios，自定义的axios有不同的拦截器，且相互不干涉，可以处理某些不需要拦截器的接口 */
export const getData = (data) => {
  console.log(data)
  return request({
    url: "/business",
    method: "post",
    data,
  });
};