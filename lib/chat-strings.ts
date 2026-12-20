import type { Locale } from './i18n';

/** The ASK window (components/chat.tsx), in every docs language. */
export const chatStrings: Record<Locale, {
  button: string;
  title: string;
  intro: string;
  examples: string[];
  placeholder: string;
  send: string;
  stop: string;
  clear: string;
  close: string;
  thinking: string;
  sources: string;
  disclaimer: string;
  stopped: string;
  errRate: string;
  errBusy: string;
  errFailed: string;
  errOffline: string;
}> = {
  en: {
    button: 'Ask',
    title: 'Ask the docs',
    intro: 'Ask anything about VPuppet. Answers come from this documentation.',
    examples: ['My webcam doesn’t start', 'How do I use VPuppet in OBS?', 'How do I connect SlimeVR trackers?'],
    placeholder: 'Your question',
    send: 'Send',
    stop: 'Stop',
    clear: 'Clear conversation',
    close: 'Close',
    thinking: 'Reading the docs',
    sources: 'Sources',
    disclaimer: 'Answers are written by Claude (Anthropic) from these docs and can be wrong. Your question is sent to our server and to Anthropic to answer it; don’t include personal information.',
    stopped: 'Stopped.',
    errRate: 'That’s a lot of questions in a short time. Try again in a few minutes.',
    errBusy: 'The assistant is busy right now. Try again shortly, or search the docs.',
    errFailed: 'Something went wrong while answering. Try again, or search the docs.',
    errOffline: 'Couldn’t reach the assistant. Check your connection and try again.',
  },
  ru: {
    button: 'Спросить',
    title: 'Вопрос по документации',
    intro: 'Спросите что угодно о VPuppet. Ответы берутся из этой документации.',
    examples: ['Веб-камера не запускается', 'Как использовать VPuppet в OBS?', 'Как подключить трекеры SlimeVR?'],
    placeholder: 'Ваш вопрос',
    send: 'Отправить',
    stop: 'Остановить',
    clear: 'Очистить разговор',
    close: 'Закрыть',
    thinking: 'Читаю документацию',
    sources: 'Источники',
    disclaimer: 'Ответы пишет Claude (Anthropic) по этой документации, и они могут быть неточными. Вопрос отправляется на наш сервер и в Anthropic для ответа; не указывайте личные данные.',
    stopped: 'Остановлено.',
    errRate: 'Слишком много вопросов за короткое время. Попробуйте через несколько минут.',
    errBusy: 'Ассистент сейчас занят. Попробуйте чуть позже или воспользуйтесь поиском.',
    errFailed: 'Не удалось ответить. Попробуйте ещё раз или воспользуйтесь поиском.',
    errOffline: 'Не удалось связаться с ассистентом. Проверьте подключение и попробуйте снова.',
  },
  'zh-CN': {
    button: '提问',
    title: '向文档提问',
    intro: '关于 VPuppet 的任何问题都可以问。回答来自本文档。',
    examples: ['摄像头无法启动', '如何在 OBS 中使用 VPuppet？', '如何连接 SlimeVR 追踪器？'],
    placeholder: '你的问题',
    send: '发送',
    stop: '停止',
    clear: '清空对话',
    close: '关闭',
    thinking: '正在查阅文档',
    sources: '来源',
    disclaimer: '回答由 Claude（Anthropic）根据本文档生成，可能有误。你的问题会发送到我们的服务器和 Anthropic 以生成回答；请勿包含个人信息。',
    stopped: '已停止。',
    errRate: '短时间内提问过多，请几分钟后再试。',
    errBusy: '助手正忙，请稍后再试，或使用文档搜索。',
    errFailed: '回答时出错。请重试，或使用文档搜索。',
    errOffline: '无法连接到助手。请检查网络后重试。',
  },
  es: {
    button: 'Preguntar',
    title: 'Pregunta a la documentación',
    intro: 'Pregunta lo que quieras sobre VPuppet. Las respuestas salen de esta documentación.',
    examples: ['Mi webcam no arranca', '¿Cómo uso VPuppet en OBS?', '¿Cómo conecto los trackers de SlimeVR?'],
    placeholder: 'Tu pregunta',
    send: 'Enviar',
    stop: 'Detener',
    clear: 'Borrar conversación',
    close: 'Cerrar',
    thinking: 'Leyendo la documentación',
    sources: 'Fuentes',
    disclaimer: 'Las respuestas las escribe Claude (Anthropic) a partir de esta documentación y pueden contener errores. Tu pregunta se envía a nuestro servidor y a Anthropic para responderla; no incluyas datos personales.',
    stopped: 'Detenido.',
    errRate: 'Demasiadas preguntas en poco tiempo. Vuelve a intentarlo en unos minutos.',
    errBusy: 'El asistente está ocupado. Inténtalo en un momento o usa la búsqueda.',
    errFailed: 'Algo falló al responder. Inténtalo de nuevo o usa la búsqueda.',
    errOffline: 'No se pudo contactar con el asistente. Revisa tu conexión e inténtalo de nuevo.',
  },
};
