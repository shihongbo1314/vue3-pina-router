// 公共数据
export const publicStore = defineStore("public", () => {
    const publicKey = ref(null);//公钥
    const host = window.location.hostname;
    const isTest = ref(host === "localhost" ? true : false); //true表示测试数据，false表示正式数据
    return {
        publicKey,
        isTest,
    };
});
