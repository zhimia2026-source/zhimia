import { buildNineBrainGuidance, NINE_BRAIN_VERSION } from "./nine_brain_helpers.ts";

Deno.test("AURORA nine-brain guidance contains all nine distinct cognitive regions", () => {
  const guidance = buildNineBrainGuidance();
  for (const label of [
    "01 感知脑", "02 世界模型脑", "03 叠加记忆脑",
    "04 感觉记忆脑", "05 情感调节脑", "06 自主思考脑",
    "07 逻辑与因果脑", "08 元认知脑", "09 演化脑",
  ]) {
    if (!guidance.includes(label)) throw new Error("missing cognitive region: " + label);
  }
  if (!guidance.includes(NINE_BRAIN_VERSION)) throw new Error("version marker missing");
});

Deno.test("AURORA nine-brain guidance preserves privacy, identity, evidence and cost boundaries", () => {
  const guidance = buildNineBrainGuidance();
  for (const phrase of [
    "不增加模型调用", "不启动后台 LOG QUERY",
    "owner_user_id 与 agent_id", "认知升级不能批量改写人格、关系或历史记忆",
    "只有真实工具回执及独立持久化证据才能标记完成",
    "不能单独证明主观意识",
  ]) {
    if (!guidance.includes(phrase)) throw new Error("missing boundary: " + phrase);
  }
});
