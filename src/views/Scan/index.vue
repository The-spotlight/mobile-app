<template>
  <div class="scan-page">
    <div class="scan-container" v-if="!isScanning">
      <div class="scan-card">
        <div class="scan-placeholder">
          <div class="scan-icon-wrap">
            <van-icon name="scan" size="64" color="var(--primary-color)" />
          </div>
          <p class="placeholder-text">点击下方按钮开始扫码</p>
          <p class="placeholder-hint">支持二维码、条形码识别</p>
        </div>
        <van-button
          type="primary"
          size="large"
          block
          round
          class="scan-btn"
          @click="startScan"
        >
          开始扫码
        </van-button>
      </div>
    </div>

    <div class="scan-area" v-else>
      <div class="scan-wrapper">
        <div id="qr-reader" ref="qrReaderRef"></div>
        <div class="scan-mask">
          <div class="scan-frame">
            <span v-for="i in 4" :key="i" class="corner" :class="`corner-${i}`"></span>
          </div>
        </div>
      </div>
      <van-button
        type="default"
        size="large"
        block
        round
        class="stop-btn"
        @click="stopScan"
      >
        停止扫码
      </van-button>
    </div>

    <van-dialog
      v-model:show="showResult"
      title="扫码结果"
      :message="scanResult"
      confirm-button-text="确定"
      @confirm="handleResultConfirm"
    />

    <van-toast />
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { Html5Qrcode } from 'html5-qrcode'
import { showToast } from 'vant'

const isScanning = ref(false)
const showResult = ref(false)
const scanResult = ref('')
const qrReaderRef = ref(null)
let html5QrCode = null

async function startScan() {
  try {
    isScanning.value = true
    await new Promise((r) => setTimeout(r, 100))

    html5QrCode = new Html5Qrcode('qr-reader')
    await html5QrCode.start(
      { facingMode: 'environment' },
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
      },
      (decodedText) => {
        scanResult.value = decodedText
        showResult.value = true
        stopScan()
      },
      () => {}
    )
  } catch (err) {
    showToast({
      message: '无法访问摄像头，请检查权限或使用 HTTPS',
      type: 'fail',
    })
    isScanning.value = false
  }
}

async function stopScan() {
  if (html5QrCode && html5QrCode.isScanning) {
    try {
      await html5QrCode.stop()
    } catch (e) {}
    html5QrCode.clear()
    html5QrCode = null
  }
  isScanning.value = false
}

function handleResultConfirm() {
  showResult.value = false
  scanResult.value = ''
}

onBeforeUnmount(() => {
  stopScan()
})
</script>

<style lang="scss" scoped>
.scan-page {
  // min-height: 100vh;
  padding: 24px 16px;
  background: var(--bg-color-page);
}

.scan-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
}

.scan-card {
  width: 100%;
  max-width: 320px;
  padding: 32px 24px;
  background: var(--bg-color-card);
  border-radius: 16px;
  box-shadow: 0 4px 20px var(--shadow-color);
  text-align: center;
}

.scan-placeholder {
  margin-bottom: 28px;

  .scan-icon-wrap {
    width: 96px;
    height: 96px;
    margin: 0 auto 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--scan-icon-bg);
    border-radius: 50%;
  }

  .placeholder-text {
    font-size: 17px;
    font-weight: 500;
    color: var(--text-color);
    margin-bottom: 8px;
  }

  .placeholder-hint {
    font-size: 13px;
    color: var(--text-color-tertiary);
  }
}

.scan-btn {
  max-width: 100%;
}

.scan-area {
  position: relative;
  padding: 16px 0;
}

.scan-wrapper {
  position: relative;
  margin: 0 auto;
  max-width: 100%;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 24px var(--shadow-color);
}

#qr-reader {
  border-radius: 16px;
  overflow: hidden;
  background: #000;

  :deep(video) {
    width: 100% !important;
    display: block;
  }

  :deep(#qr-shaded-region) {
    border-width: 50px !important;
  }
}

.scan-mask {
  pointer-events: none;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.scan-frame {
  position: relative;
  width: 240px;
  height: 240px;
  border: 2px solid var(--primary-color);
  border-radius: 12px;
  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.5);

  .corner {
    position: absolute;
    width: 24px;
    height: 24px;
    border-color: var(--primary-color);
    border-style: solid;
    border-width: 0;

    &.corner-1 {
      top: 0;
      left: 0;
      border-top-width: 3px;
      border-left-width: 3px;
      border-radius: 12px 0 0 0;
    }

    &.corner-2 {
      top: 0;
      right: 0;
      border-top-width: 3px;
      border-right-width: 3px;
      border-radius: 0 12px 0 0;
    }

    &.corner-3 {
      bottom: 0;
      left: 0;
      border-bottom-width: 3px;
      border-left-width: 3px;
      border-radius: 0 0 0 12px;
    }

    &.corner-4 {
      bottom: 0;
      right: 0;
      border-bottom-width: 3px;
      border-right-width: 3px;
      border-radius: 0 0 12px 0;
    }
  }
}

.stop-btn {
  margin-top: 24px;
}
</style>
