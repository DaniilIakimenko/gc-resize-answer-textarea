(function () {
  "use strict";

  function init() {
    // Ищем контейнер с классом message-form-input и внутри него textarea
    const textarea = document.querySelector(
      ".message-form-input textarea.v-field__input"
    );

    if (textarea.dataset.resizeEnabled) {
      return;
    }

    textarea.dataset.resizeEnabled = "true";

    // Основные стили
    textarea.style.maxHeight = "50vh";
    textarea.style.minHeight = "50px";
    textarea.style.resize = "none";
    textarea.style.overflow = "auto";

    // Создаем handle
    const handle = document.createElement("div");
    handle.innerHTML = "☰";
    handle.style.cssText = `
      position: absolute;
      top: -6px;
      left: 50%;
      transform: translateX(-50%);
      width: 40px;
      height: 12px;
      background: rgba(0,0,0,0.3);
      border-radius: 0 0 4px 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8px;
      color: white;
      cursor: ns-resize;
      opacity: 0.7;
      transition: opacity 0.2s;
      z-index: 1000;
      user-select: none;
    `;

    // Обработчики для handle
    handle.addEventListener("mousedown", function (e) {
      e.preventDefault();
      const startY = e.clientY;
      const startHeight = textarea.offsetHeight;

      function onMouseMove(e) {
        const deltaY = startY - e.clientY;
        const newHeight = Math.max(startHeight + deltaY, 50);
        textarea.style.height = newHeight + "px";
        textarea.scrollTop = textarea.scrollHeight;
      }

      function onMouseUp() {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
      }

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    });

    // Добавляем контейнер и handle
    const container = document.createElement("div");
    container.style.cssText = `
      position: relative;
      display: inline-block;
      width: 100%;
      margin-top: 8px;
    `;

    // Заменяем textarea в DOM
    textarea.parentNode.insertBefore(container, textarea);
    container.appendChild(textarea);
    container.appendChild(handle);

    // Автоматическое увеличение при вводе текста
    function autoResize() {
      textarea.style.height = "auto";
      let newHeight = Math.max(textarea.scrollHeight, 50);
      textarea.style.height = newHeight + "px";
    }

    textarea.addEventListener("input", autoResize);
    textarea.addEventListener("change", autoResize);
    textarea.addEventListener("focus", autoResize);

    // Инициализация начальной высоты
    setTimeout(autoResize, 100);

    let lastValue = textarea.value;

    function checkValueChange() {
      if (textarea.value !== lastValue) {
        lastValue = textarea.value;
        autoResize();
      }
    }

    let checkInterval = setInterval(checkValueChange, 200);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        clearInterval(checkInterval);
      } else {
        checkInterval = setInterval(checkValueChange, 200);
      }
    });
  }

  // Запуск с несколькими попытками
  function start() {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      setTimeout(init, 1000);
    }

    // Дополнительные попытки на случай динамической загрузки
    setTimeout(init, 2000);
    setTimeout(init, 4000);
  }

  start();
})();
