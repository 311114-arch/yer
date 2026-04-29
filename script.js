document.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('add-btn');
    const titleInput = document.getElementById('todo-title');
    const descInput = document.getElementById('todo-desc');
    const listContainer = document.getElementById('todo-list');

    /**
     * 新增待辦事項的函式
     * @param {string|null} defaultTitle - 預設標題
     * @param {string|null} defaultDesc - 預設描述
     */
    function addTodo(defaultTitle = null, defaultDesc = null) {
        const title = defaultTitle !== null ? defaultTitle : titleInput.value.trim();
        const desc = defaultDesc !== null ? defaultDesc : descInput.value.trim();
        const emptyMsg = document.getElementById('empty-message');

        if (title === "") {
            showError("請至少輸入標題");
            return;
        }

        if (emptyMsg) {
            emptyMsg.remove();
        }

        // 建立待辦事項容器元件
        const itemDiv = document.createElement('div');
        itemDiv.className = 'todo-item';
        itemDiv.style.flexDirection = "column"; // 改為垂直排列以利展開
        itemDiv.style.alignItems = "stretch";
        itemDiv.style.cursor = "pointer";

        // 上半部：標題與按鈕列
        const headerDiv = document.createElement('div');
        headerDiv.style.display = "flex";
        headerDiv.style.justifyContent = "space-between";
        headerDiv.style.alignItems = "center";
        headerDiv.style.width = "100%";

        const titleSpan = document.createElement('span');
        titleSpan.className = 'todo-title';
        titleSpan.innerText = title;
        
        const btnGroup = document.createElement('div');
        btnGroup.style.display = "flex";
        btnGroup.style.gap = "5px";

        // 建立編輯按鈕
        const editBtn = document.createElement('button');
        editBtn.className = 'delete-btn';
        editBtn.style.backgroundColor = "#4CAF50";
        editBtn.innerText = '編輯';
        editBtn.onclick = function(e) {
            e.stopPropagation(); // 防止觸發摺疊效果
            const newDesc = prompt("請輸入新的描述：", descP.innerText);
            if (newDesc !== null) {
                descP.innerText = newDesc;
                // 如果編輯後有內容，且目前是展開狀態，則顯示
                if (newDesc.trim() !== "" && descP.style.display === "none" && !isCollapsed) {
                    descP.style.display = "block";
                }
            }
        };

        // 建立刪除按鈕
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerText = '刪除';
        deleteBtn.onclick = function(e) {
            e.stopPropagation(); // 防止觸發摺疊效果
            itemDiv.remove();
            checkEmpty();
        };

        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(deleteBtn);
        headerDiv.appendChild(titleSpan);
        headerDiv.appendChild(btnGroup);

        // 下半部：描述區域（預設隱藏）
        const descP = document.createElement('p');
        descP.className = 'todo-desc';
        descP.innerText = desc;
        descP.style.marginTop = "10px";
        descP.style.paddingTop = "10px";
        descP.style.borderTop = "1px solid rgba(255,255,255,0.1)";
        descP.style.display = "none"; // 初始狀態縮回去

        let isCollapsed = true;

        // 點擊整塊 item 進行展開/縮回
        itemDiv.onclick = function() {
            if (descP.innerText.trim() === "") {
                // 如果沒有描述，可以選擇不反應或顯示提示
                return;
            }
            if (isCollapsed) {
                descP.style.display = "block";
            } else {
                descP.style.display = "none";
            }
            isCollapsed = !isCollapsed;
        };

        itemDiv.appendChild(headerDiv);
        itemDiv.appendChild(descP);
        listContainer.appendChild(itemDiv);

        if (defaultTitle === null) {
            titleInput.value = '';
            descInput.value = '';
            titleInput.focus();
        }
    }

    /**
     * 檢查列表是否為空
     */
    function checkEmpty() {
        if (listContainer.children.length === 0) {
            const newEmptyMsg = document.createElement('div');
            newEmptyMsg.id = 'empty-message';
            newEmptyMsg.innerText = '目前沒有任何事項';
            listContainer.appendChild(newEmptyMsg);
        }
    }

    /**
     * 顯示錯誤提示
     */
    function showError(text) {
        const message = document.createElement('div');
        message.style.cssText = "color: #ffcccc; margin-top: -10px; margin-bottom: 10px; font-size: 0.8rem;";
        message.innerText = text;
        titleInput.parentNode.insertBefore(message, titleInput.nextSibling);
        setTimeout(() => message.remove(), 2000);
    }

    // --- 初始載入：預設顯示兩個待辦事項，描述為空白 ---
    addTodo("Todo 1", "");
    addTodo("Todo 2", "");

    // 監聽新增按鈕點擊事件
    addBtn.addEventListener('click', () => addTodo());

    // 監聽鍵盤事件
    descInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            addTodo();
        }
    });
});