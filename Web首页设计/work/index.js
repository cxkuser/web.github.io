window.onload = function () {
    // 实现下拉菜单
    // 在整个网页里面，找到id=xx的元素
    var test = document.getElementById("test");
    var list = document.getElementById("list");
    // 在test这个盒子里面 找到所有的span标签 [0]表示第一个
    var span = test.getElementsByTagName("span")[0];
    var a = test.getElementsByTagName("a")[0];

    // 鼠标放上去后，要执行的代码
    test.onmouseover = function () {
        // style.display 控制元素显示/隐藏的样式属性
        // "block":让元素正常显示，并独占一行
        list.style.display = "block";
        // style.border:操作元素的边框样式
        this.style.border = "1px solid #e5e5e5";
        // 给a链接的颜色改成红色
        a.style.color = "#ee3350";
        // 鼠标悬浮的时候星星变成红色
        span.className = "span2";
    }

    // 鼠标移出，恢复默认
    test.onmouseout = function () {
        list.style.display = "";
        this.style.border = "";
        a.style.color = "";
        span.className = "";
    }

    // 找到id=lx的容器盒子
    var lx = document.getElementById("lx");
    // 在lx里面取得第一个span标签
    var span1 = lx.getElementsByTagName("span")[0];
    // 在lx里面取得第一个a链接
    var a1 = lx.getElementsByTagName("a")[0];

    // 鼠标移入的效果
    lx.onmouseover = function () {
        a1.style.color = "#ee3350";
        span1.className = "span3";
    }
    //鼠标移出效果



    // 焦点图
    // 记录当前显示的是第几张图，默认从0（第一张）开始
    var current_index = 0;
    // 开启定时器，每5秒执行一次自动换图
    var timer = window.setInterval(autoChange, 5000);
    // 获取所有圆点按钮li集合
    var button_li = document.getElementById("button").getElementsByTagName("li");
    // 获取所有存放图片的div
    var pic_div = document.getElementById("banner_pic").getElementsByTagName("div");

    // 循环
    // 从0点开始，只要没有历经所有的圆点，就继续往后走
    for (var i = 0; i < button_li.length; i++) {
        // 鼠标悬浮的时候，第i个按钮要执行的代码
        button_li[i].onmouseover = function () {
            if (timer) {
                // 如果自动播放在运行，鼠标悬浮放上去就关闭
                clearInterval(timer);
            }
            // 从0点开始，只要没有历经所有的图片，就继续往后走
            for (var j = 0; j < pic_div.length; j++) {
                // 将当前索引对应的元素设置为显示，j是当前悬浮的按钮
                if (button_li[j] == this) {
                    // 如果鼠标没有悬浮，就自动播放
                    current_index = j;
                    // 如果鼠标悬浮，按钮就高亮显示
                    button_li[j].className = "current";
                    // 同时图片显示
                    pic_div[j].className = "current";
                }
                else {
                    // 否则图片隐藏
                    pic_div[j].className = "pic";
                    // 按钮不亮
                    button_li[j].className = "but";
                }
            }
        }

        //移出
        button_li[i].onmouseout = function () {
            timer = setInterval(autoChange, 5000);
        }

    }

    function autoChange() {
        //自增索引，切换下一张
        ++current_index;
        //索引等于图片总数，就回到第0张，实现循环
        if (current_index == button_li.length) { current_index = 0; }

        //遍历所有图片和圆点
        for (var i = 0; i < button_li.length; i++) {
            if (i == current_index) {
                //当下图片和圆点显示
                button_li[i].className = "current";
                pic_div[i].className = "current";
            }
            //圆点和图片默认隐藏
            else {
                button_li[i].className = "but";
                pic_div[i].className = "pic";
            }
        }
    }

    // 原创专区
    // 标题
    var m_essage_li = document.getElementById("m_essage").getElementsByTagName("li")
    // 列表
    var message_con_dl = document.getElementById("message_con").getElementsByTagName("dl")

    // 第一次循环: 给每个tap绑定悬浮
    for (var c = 0; c < m_essage_li.length; c++) {
        m_essage_li[c].onmouseover = function () {
            // 第二次循环
            for (var b = 0; b < message_con_dl.length; b++) {
                if (m_essage_li[b] == this) {
                    m_essage_li[b].className = "current"
                    message_con_dl[b].className = "current"
                } else {
                    m_essage_li[b].className = "";
                    message_con_dl[b].className = ""
                }
            }
        }
    }



}


