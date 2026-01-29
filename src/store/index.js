import { createStore } from 'vuex'

export default createStore({
  state: {
    count: 0
},
mutations: {
// 进行数据更新，改变数据状态
    countType(state, action){
        console.log(action)
        state.count =  state.count + action.payload
    }
},
actions: {
//执行动作，数据请求
    addCount({commit}){
        fetch('./data.json')
        .then(function(response) {
            console.log("vuex")
            console.log(response)
            return response.json();
        })
        .then(function(myJson) {
            console.log("myJson")
            console.log(myJson)
            let action = {
                type: 'countType',
                payload: myJson.text
            }
            commit(action)
        });
    }
},
getters: {
// 获取到最终的数据结果
    getCount(state){
        return state.count
    }
}

})
