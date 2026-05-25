<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { transitions } from "../../../animations";
import { t } from "../../../i18n/utils/translate";
import Social from "../../../components/Social.vue";

const contactElement = ref<HTMLElement | null>(null);

onMounted(() => {
  if (contactElement.value) {
    transitions.contact.setup(contactElement.value);
  }
});

onUnmounted(() => {
  transitions.contact.destroy();
});
</script>

<template>
  <div class="contact grid" ref="contactElement">
    <div class="contact-content">
      <h2 class="contact-title" v-html="t('lets-work-together')"></h2>
      <Social variant="background" />
    </div>

    <div class="contact-cards">
      <!-- Servidores en Rack -->
      <div class="infra-card" data-hoversound="hover">
        <div class="infra-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 3h13.5m-13.5-6h13.5m-13.5-3h13.5m-13.5-3h13.5m-13.5 15h13.5M3 5.25a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 5.25v13.5A2.25 2.25 0 0 1 18.75 21H5.25A2.25 2.25 0 0 1 3 18.75V5.25Z" />
          </svg>
          <div class="status-lights">
            <span class="light blinking-green"></span>
            <span class="light blinking-blue"></span>
            <span class="light blinking-green"></span>
          </div>
        </div>
        <div class="infra-info">
          <h3 class="text-gray-900 text-sm">Servidores en Rack</h3>
          <p class="text-gray-700 text-sm">Infraestructura escalable, contenedores y sistemas de alta disponibilidad.</p>
        </div>
      </div>

      <!-- Computadores/Estaciones de Trabajo -->
      <div class="infra-card" data-hoversound="hover">
        <div class="infra-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
          </svg>
          <div class="status-lights">
            <span class="light glowing-blue"></span>
          </div>
        </div>
        <div class="infra-info">
          <h3 class="text-gray-900 text-sm">Estaciones de Trabajo</h3>
          <p class="text-gray-700 text-sm">Desarrollo optimizado y entornos de trabajo locales de alto rendimiento.</p>
        </div>
      </div>

      <!-- Cables de Red/Conectividad -->
      <div class="infra-card" data-hoversound="hover">
        <div class="infra-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 3v1.5M4.5 8.25H3m10.5A2.25 2.25 0 0 1 15.75 6h2.25A2.25 2.25 0 0 1 20.25 8.25v2.25A2.25 2.25 0 0 1 18 12.75h-2.25A2.25 2.25 0 0 1 13.5 10.5V8.25Zm-9 9A2.25 2.25 0 0 1 6.75 15h2.25A2.25 2.25 0 0 1 11.25 17.25v2.25A2.25 2.25 0 0 1 9 21.75H6.75A2.25 2.25 0 0 1 4.5 19.5v-2.25Zm9 0a2.25 2.25 0 0 1 2.25-2.25h2.25a2.25 2.25 0 0 1 2.25 2.25v2.25a2.25 2.25 0 0 1-2.25 2.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25ZM6 8.25v4.5M12 11.25h-6m6 0v3.75m0-3.75h6.75M12 4.5H6.75A2.25 2.25 0 0 0 4.5 6.75v4.5M15.75 3v1.5M8.25 4.5h7.5" />
          </svg>
          <div class="status-lights">
            <span class="light blinking-green"></span>
            <span class="light glowing-cyan"></span>
          </div>
        </div>
        <div class="infra-info">
          <h3 class="text-gray-900 text-sm">Conectividad y Redes</h3>
          <p class="text-gray-700 text-sm">Integración continua (CI/CD) y enrutamiento de red optimizado.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.contact {
  width: 100%;
  max-width: calc(var(--svw) * 100);
  overflow: hidden;
  min-height: calc(var(--lvh) * 100);
  padding: var(--space-outer);
  padding-top: var(--space-lg);
  align-items: center;

  @include mixins.mq("md") {
    padding-top: var(--space-xxl);
  }

  &-content {
    position: relative;
    padding-top: var(--space-md);
    grid-column: 1 / 13;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);

    @include mixins.mq("sm") {
      grid-column: 1 / 8;
    }

    @include mixins.mq("md") {
      gap: var(--space-xl);
      grid-column: 1 / 6;
      padding-top: var(--space-lg);
    }

    @include mixins.mq("lg") {
      grid-column: 2 / 6;
    }
  }

  &-title {
    font-weight: 900;
    letter-spacing: 0.02em;
    font-size: var(--font-size-title-md);

    @include mixins.mq("sm") {
      font-size: var(--font-size-title-lg);
    }

    @include mixins.mq("xl") {
      font-size: var(--font-size-title-xl);
    }
  }

  &-cards {
    grid-column: 1 / 13;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    margin-top: var(--space-lg);

    @include mixins.mq("sm") {
      grid-column: 8 / 13;
      margin-top: 0;
    }

    @include mixins.mq("md") {
      grid-column: 7 / 13;
    }

    @include mixins.mq("lg") {
      grid-column: 7 / 12;
    }
  }

  .infra-card {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    background: rgba(0, 0, 0, 0.02);
    border: var(--stroke-sm) solid rgba(0, 0, 0, 0.06);
    border-radius: var(--radius-md);
    padding: var(--space-md);
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);

    &:hover {
      background: rgba(0, 0, 0, 0.05);
      border-color: var(--color-cyan-500);
      transform: translateY(-2px);
    }

    .infra-icon {
      position: relative;
      flex-shrink: 0;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.04);
      border-radius: var(--radius-sm);
      color: var(--color-text-400);

      svg {
        width: 26px;
        height: 26px;
      }

      .status-lights {
        position: absolute;
        bottom: 4px;
        right: 4px;
        display: flex;
        gap: 3px;

        .light {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          display: inline-block;

          &.blinking-green {
            background-color: #10b981;
            box-shadow: 0 0 6px #10b981;
            animation: pulse-light 1.2s infinite alternate;
          }

          &.blinking-blue {
            background-color: #3b82f6;
            box-shadow: 0 0 6px #3b82f6;
            animation: pulse-light 0.8s infinite alternate;
          }

          &.glowing-blue {
            background-color: #06b6d4;
            box-shadow: 0 0 8px #06b6d4;
          }

          &.glowing-cyan {
            background-color: #00ffff;
            box-shadow: 0 0 8px #00ffff;
          }
        }
      }
    }

    .infra-info {
      h3 {
        font-size: var(--font-size-sm);
        font-weight: 700;
        margin-bottom: 4px;
        color: var(--color-text-400);
      }

      p {
        font-size: var(--font-size-sm);
        color: var(--color-text-300);
        line-height: 1.3;
      }
    }
  }

  @keyframes pulse-light {
    0% { opacity: 0.3; }
    100% { opacity: 1; }
  }
}
</style>
