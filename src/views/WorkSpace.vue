<template>
  <div class="workTable">
    <div class="upperHalf">
      <div class="herosectionLeft">
        <div class="header">油藏工程工作台</div>
        <div class="content">高效 · 专业 · 智能</div>
        <div class="heroDecoration"></div>
      </div>
      <div class="herosectionRight">
        <div class="header">
          <div class="headerLeft">
            <img class="headerIcon" src="/images/quickSectionIcon.png" alt="" />
            <div class="headerTitle">快捷入口</div>
          </div>
          <button class="all-tools-button" type="button">全部工具-></button>
        </div>
        <!-- <div class="tableContent">¥
          <div class="upperTable">
            <div class="table01">
              <img class="tableIcon" src="/images/tableContent/01.png" alt="" />
              <div class="tableText">吸水指数</div>
            </div>
            <div class="table02">
              <img class="tableIcon" src="/images/tableContent/02.png" alt="" />
              <div class="tableText">水驱特征</div>
            </div>
            <div class="table03">
              <img class="tableIcon" src="/images/tableContent/03.png" alt="" />
              <div class="tableText">采收率预测</div>
            </div>
            <div class="table04">
              <img class="tableIcon" src="/images/tableContent/04.png" alt="" />
              <div class="tableText">耗水率图版</div>
            </div>
          </div>
          <div class="lowerTable">
            <div class="table05">
              <img class="tableIcon" src="/images/tableContent/05.png" alt="" />
              <div class="tableText">采油速度和含水率</div>
            </div>
            <div class="table06">
              <img class="tableIcon" src="/images/tableContent/06.png" alt="" />
              <div class="tableText">射孔匹配</div>
            </div>
            <div class="table07">
              <img class="tableIcon" src="/images/tableContent/07.png" alt="" />
              <div class="tableText">抛开程度</div>
            </div>
            <div class="table08">
              <img class="tableIcon" src="/images/tableContent/08.png" alt="" />
              <div class="tableText">井组注采曲线</div>
            </div>
          </div>
        </div> -->
        <div class="cardList">
          <div
            v-for="item in itemCard"
            :key="item.key"
            class="card"
          >
            <img class="tableIcon" :src="item.icon" alt="" />
            <div class="tableText">{{ item.name }}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="lowerHalf">
      <div class="header">
        <img class="headerIcon" src="/images/functionIcon.png" alt="" />
        <div class="headerTitle">数据和功能</div>
      </div>
      <div class="categoryGroup">
        <div
          v-for="item in itemList"
          :key="item.key"
          class="categoryTab"
        >
          {{ item.name }}
        </div>
      </div>
      <div class="functionList">
        <div 
          v-for="(item, i) in itemCell"
          :key="i"
          class="card">
          <img class="tableIcon" :src="item.icon" alt="" />
          <div class="tableText">{{ item.name }}</div>
        </div>
        <!-- <div class="CardList01">
          <div class="card01">
            <img class="tableIcon" src="/images/tableContent/11.png" alt="" />
            <div class="tableText">解释匹配</div>
          </div>
          <div class="card02">
            <img class="tableIcon" src="/images/tableContent/22.png" alt="" />              
            <div class="tableText">射孔匹配</div>
          </div>
          <div class="card03">
            <img class="tableIcon" src="/images/tableContent/33.png" alt="" />
            <div class="tableText">采收率预测</div>
          </div>
          <div class="card04">              
            <img class="tableIcon" src="/images/tableContent/44.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card05">
            <img class="tableIcon" src="/images/tableContent/55.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card06">
            <img class="tableIcon" src="/images/tableContent/66.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card07">
            <img class="tableIcon" src="/images/tableContent/77.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
        </div>  
        <div class="CardList02">
          <div class="card01">
            <img class="tableIcon" src="/images/tableContent/111.png" alt="" />
            <div class="tableText">解释匹配</div>
          </div>
          <div class="card02">
            <img class="tableIcon" src="/images/tableContent/222.png" alt="" />              
            <div class="tableText">射孔匹配</div>
          </div>
          <div class="card03">
            <img class="tableIcon" src="/images/tableContent/333.png" alt="" />
            <div class="tableText">采收率预测</div>
          </div>
          <div class="card04">              
            <img class="tableIcon" src="/images/tableContent/444.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card05">
            <img class="tableIcon" src="/images/tableContent/555.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card06">
            <img class="tableIcon" src="/images/tableContent/666.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card07">
            <img class="tableIcon" src="/images/tableContent/777.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
        </div>  
        <div class="CardList03">
          <div class="card01">
            <img class="tableIcon" src="/images/tableContent/1111.png" alt="" />
            <div class="tableText">解释匹配</div>
          </div>
          <div class="card02">
            <img class="tableIcon" src="/images/tableContent/2222.png" alt="" />              
            <div class="tableText">射孔匹配</div>
          </div>
          <div class="card03">
            <img class="tableIcon" src="/images/tableContent/3333.png" alt="" />
            <div class="tableText">采收率预测</div>
          </div>
          <div class="card04">              
            <img class="tableIcon" src="/images/tableContent/4444.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card05">
            <img class="tableIcon" src="/images/tableContent/5555.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card06">
            <img class="tableIcon" src="/images/tableContent/6666.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card07">
            <img class="tableIcon" src="/images/tableContent/7777.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
        </div>  
        <div class="CardList04">
          <div class="card01">
            <img class="tableIcon" src="/images/tableContent/11111.png" alt="" />
            <div class="tableText">解释匹配</div>
          </div>
          <div class="card02">
            <img class="tableIcon" src="/images/tableContent/22222.png" alt="" />              
            <div class="tableText">射孔匹配</div>
          </div>
          <div class="card03">
            <img class="tableIcon" src="/images/tableContent/33333.png" alt="" />
            <div class="tableText">采收率预测</div>
          </div>
          <div class="card04">              
            <img class="tableIcon" src="/images/tableContent/44444.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card05">
            <img class="tableIcon" src="/images/tableContent/55555.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
          <div class="card06">
            <img class="tableIcon" src="/images/tableContent/66666.png" alt="" />
            <div class="tableText">耗水率图版</div>
          </div>
        </div>   -->
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {onMounted, ref} from 'vue';

const itemCard = [
  {
    key: 1,
    icon: '/images/tableContent/01.png',
    name: '吸水指数'
  },
  {
    key: 2,
    icon: '/images/tableContent/02.png',
    name: '水驱特征'
  },
  {
    key: 3,
    icon: '/images/tableContent/03.png',
    name: '采收率预测'
  },
  {
    key: 4,
    icon: '/images/tableContent/04.png',
    name: '耗水率图版'
  },
  {
    key: 5,
    icon: '/images/tableContent/05.png',
    name: '采油速度和含水率'
  },
  {
    key: 6,
    icon: '/images/tableContent/06.png',
    name: '射孔匹配'
  },
  {
    key: 7,
    icon: '/images/tableContent/07.png',
    name: '抛开程度'
  },
  {
    key: 8,
    icon: '/images/tableContent/08.png',
    name: '井组注采曲线'
  },
]

const itemList = [
  {
    key: 1,
    name: "基础数据",
    icon: "/images/tableContent/11.png",
    description: "基础数据描述",
  },
  {
    name: "地质研究",
    icon: "/images/tableContent/22.png",
    description: "地质研究描述",
  },
  {
    name: "动态分析",
    icon: "/images/tableContent/33.png",
    description: "动态分析描述",
  },
  {
    name: "开发效果评价",
    icon: "/images/tableContent/44.png",
    description: "开发效果评价描述",
  },
  {
    name: "油藏工程",
    icon: "/images/tableContent/55.png",
    description: "油藏工程描述",
  },
  {
    name: "治理方案",
    icon: "/images/tableContent/66.png",
    description: "治理方案描述",
  },
]

let itemCell = ref<any[]>([]);

onMounted(() => {
  itemCell.value = [
  {
    key: 1,
    icon: '/images/tableContent/11.png',
    name: '解释匹配',
    path: 'www.baidu.com',
  },
  {
    key: 2,
    icon: '/images/tableContent/22.png',
    name: '射孔匹配',
    path: 'www.baidu.com',
  },
  {
    key: 3,
    icon: '/images/tableContent/33.png',
    name: '物性分类',
    path: 'www.baidu.com',
  },
  {
    key: 4,
    icon: '/images/tableContent/44.png',
    name: '电性特征',
    path: 'www.baidu.com',
  },
  {
    key: 5,
    icon: '/images/tableContent/55.png',
    name: '非均质性',
    path: 'www.baidu.com',
  },
  {
    key: 6,
    icon: '/images/tableContent/66.png',
    name: '隔夹层',
    path: 'www.baidu.com',
  },
  {
    key: 7,
    icon: '/images/tableContent/77.png',
    name: '洛伦兹曲线',
    path: 'www.baidu.com',
  },
  {
    key: 8,
    icon: '/images/tableContent/111.png',
    name: '梯里真算',
    path: 'www.baidu.com',  
  },
   {
    key: 9,
    icon: '/images/tableContent/222.png',
    name: '出油下限',
    path: 'www.baidu.com',
  },
  {
    key: 10,
    icon: '/images/tableContent/333.png',
    name: '剩余油计算',
    path: 'www.baidu.com',
  },
  {
    key: 11,
    icon: '/images/tableContent/444.png',
    name: '水体能量评价',
    path: 'www.baidu.com',
  },
  {
    key: 12,
    icon: '/images/tableContent/555.png',
    name: '油水分布',
    path: 'www.baidu.com',
  },
  {
    key: 13,
    icon: '/images/tableContent/666.png',
    name: '边底水分析',
    path: 'www.baidu.com',
  },
  {
    key: 14,
    icon: '/images/tableContent/777.png',
    name: '沉积微相示意图',
    path: 'www.baidu.com',
  },
  {
    key: 15,
    icon: '/images/tableContent/1111.png',
    name: '沙体接触关系',
    path: 'www.baidu.com',
  },
  {
    key: 16,
    icon: '/images/tableContent/2222.png',
    name: '单沙体河道预测',
    path: 'www.baidu.com',
  },
  {
    key: 17,
    icon: '/images/tableContent/3333.png',
    name: '砂厚曲线',
    path: 'www.baidu.com',
  },
  {
    key: 18,
    icon: '/images/tableContent/4444.png',
    name: 'CM图版',
    path: 'www.baidu.com',
  },
  {
    key: 19,
    icon: '/images/tableContent/5555.png',
    name: '萨组图版',
    path: 'www.baidu.com',
  },
  {
    key: 20,
    icon: '/images/tableContent/6666.png',
    name: '二次解释对比',
    path: 'www.baidu.com',
  },
  {
    key: 21,
    icon: '/images/tableContent/7777.png',
    name: '砂体论证',
    path: 'www.baidu.com',
  },
  {
    key: 22,
    icon: '/images/tableContent/11111.png',
    name: '砂体分类',
    path: 'www.baidu.com',
  },
  {
    key: 23,
    icon: '/images/tableContent/22222.png',
    name: '连积分析',
    path: 'www.baidu.com',
  },
  {
    key: 24,
    icon: '/images/tableContent/33333.png',
    name: '微构造分析',
    path: 'www.baidu.com',
  },
  {
    key: 25,
    icon: '/images/tableContent/44444.png',
    name: '缝网',
    path: 'www.baidu.com',
  },
  {
    key: 26,
    icon: '/images/tableContent/55555.png',
    name: '程度',
    path: 'www.baidu.com',
  },
  {
    key: 27,
    icon: '/images/tableContent/66666.png',
    name: '假组油藏',
    path: 'www.baidu.com',
  },
]

  console.log('itemCell:', itemCell);

});
</script>

<style scoped>
.workTable{
  width: 100%;
  /* 至少占满一屏，内容多时还能继续撑高 */
  min-height: 100vh;
  /*则让内边距包含在设置的尺寸里，避免额外撑宽*/
  box-sizing: border-box;

  background-image: url('/images/backgroundMain.png');
  background-size: cover;
  padding: 80px 16px 72px 16px;
  
  font-family: 'Noto Sans SC';
  color: #00165E;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 24px;
}
.upperHalf{
  display: flex;
  gap: 16px;
  flex-direction: row;
  justify-content: space-between;
  height: auto;
  min-height: 320px;
}
.herosectionLeft{
  flex: 3;
  background-image: url('/images/workspaceBanner.png');
  background-size: cover;
  border-radius: 24px;   
  .header{
    margin-top: 80px;
    margin-left: 48px;
    font-weight: bold;
    font-size: 40px;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
  .content{
    margin-top: 16px;
    margin-left: 48px;
    font-weight: 400;
    font-size: 24px;
    color: #42639D;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
  .heroDecoration{
    margin-top: 24px;
    margin-left: 48px;
    width: 40px;
    height: 4px;
    background: #2683FF;
  }
}
.herosectionRight{
  flex: 2;
  display: flex;
  flex-direction: column;

  .header{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 24px;
    margin-left: 24px;
    margin-right: 24px;

    .headerLeft{
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;

      .headerIcon{
        width: 24px;
        height: 24px;
      }
      .headerTitle{
        font-size: 24px;
        font-weight: bold;
      }
    }
    .all-tools-button{
      color: #168cff;         
      font-size: 16px;
      background: transparent; 
      border: none;           
      padding: 0;           
      cursor: pointer;       
    }
  }
  .cardList{
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin: 20px 24px;

    .card {
      width: 100px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;

      padding: 16px 6px;
      box-sizing: border-box;

      background-color: #fff;
      border-radius: 24px;

      .tableIcon{
        width: 40px;
        height: 40px;
      }
      .tableText{
        font-size: 16px;
        color: #00165E;
        align-items: center;
        overflow-wrap: anywhere;
      }
    }
  }
}
.herosectionRight,
.lowerHalf {
  background-color: #F9FBFF; 
  border-radius: 24px;   
  padding: 16px;   
  box-shadow: 0px 3px 10px 0px rgba(82, 133, 235, 0.09);       
}
.lowerHalf{
  .header{
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-top: 24px;
    margin-left: 24px;
    gap: 16px;
    .headerIcon{
      width: 24px;
      height: 24px;
    }
    .headerTitle{
      font-size: 24px;
      font-weight: bold;
    }
  }
  .categoryGroup{
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 20px 24px;
    .categoryTab{
      padding: 10px;
      border-radius: 8px;
      background-color: rgba(236, 239, 247, 1);

      font-size: 16px;
      color: rgba(17, 28, 57, 1);
    }
  }
  .functionList{
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    /* margin: 0 24px 24px 24px; */

    .card {
      width: 100px;
      display: flex;


      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;

      padding: 16px 6px;
      box-sizing: border-box;

      background-color: #fff;
      border-radius: 24px;

      .tableIcon{
        width: 40px;
        height: 40px;
      }
      .tableText{
        font-size: 16px;
        color: #00165E;
        align-items: center;
        overflow-wrap: anywhere;
      }
    }

    
    /* .CardList01,
    .CardList02,
    .CardList03,
    .CardList04 {
      display: flex;
      flex-direction: row;
      gap: 8px;
      justify-content: space-between;
      align-items: stretch;

      .card01,
      .card02,
      .card03,
      .card04,
      .card05,
      .card06,
      .card07 {
        flex: 1;
        min-width: 0;

        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;

        padding: 16px 6px;
        box-sizing: border-box;

        background-color: #fff;
        border-radius: 24px;

        .tableIcon{
          width: 40px;
          height: 40px;
        }
        .tableText{
          font-size: 16px;
          color: #00165E;
          align-items: center;
          overflow-wrap: anywhere;
        }
      }
    } */
  }
}

</style> 