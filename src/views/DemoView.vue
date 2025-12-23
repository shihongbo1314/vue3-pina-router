<template>
    <div class="viewDiv">
        <div class="no-div">
            <img :src="noImg" >
            <p>功能正在开发中</p>
        </div>
    </div>
</template>

<script setup>
import noImg from '@/assets/images/noting_warning.png'

</script>

<style lang="scss" scoped>
.viewDiv {
    width: 100%;
    height: 100%;
    position: relative;
    background-color: #ccc;
}

.no-div {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    img{
        width: 300px;
    }
    p{  
        text-align: center;
        font-size: 20px;
    }
}
</style>
