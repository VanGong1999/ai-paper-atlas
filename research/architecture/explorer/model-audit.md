# 模型目录证据审计

核验日期：2026-11-30。范围来自用户完整附件中的11张模型表，89行名称逐行转录到 requested-scope.json；原始文章只用于范围提示，不作为模型参数的单一证据。

目录共94个版本：35个通过 existingModelId 复用既有模型，59个新目录条目。规格不充当家族，家族名有明确代表版本。另提供93条请求名映射，包含 Air 的独立拆分及 GPT-4/4o/5 的知识介绍；Qwen1.5-MoE 作为额外早期分支单列。

## 证据保存

新增46份官方配置（45份config.json、1份Mistral原生params.json）、53份官方模型卡、4份官方模型实现。配置与模型卡均固定HF仓库revision，原始文件保留SHA256。现有29份固定配置继续从既有models与sources复用；另6个旧条目保留其既有论文/实现来源。仅下载元数据与源码，没有下载模型权重。

Nemotron-H官方原始配置包含非标准JSON数字Infinity。原始文件与SHA保持不变；manifest将Infinity规范成字符串并记录parsingNote。测试比较时执行同一规范化，不修改源证据。

## 已明确的证据边界

- Grok 2.5：附件名称保留为检索别名，官方核验到的是xai-org/grok-2。名称、解释与evidenceNote均明确只确认Grok 2，不宣称验证了独立2.5架构。
- Qwen2.5：公开7B Dense已核验；附件中提及的MoE未取得对应官方公开配置，没有用不存在的48B-A14B补齐。Qwen1.5-MoE和Qwen3 MoE分别有真实配置。
- Llama 1只使用原论文；删除了最初发现的第三方转换配置，未把它标成Meta第一方证据。Llama 2/3.1/3.2/3.3与Gemma 1/2的配置受访问门禁，使用官方模型卡或论文。
- Tiny Aya Base官方卡确认3.35B；配置受门禁，保留有限证据状态，精确层数/头数/内部缓存未补默认值。
- Phi家族固定代表为Phi-3-mini-4k-instruct，Sarvam家族固定Sarvam-1，RWKV固定RWKV-6 World 1.6B，MiMo固定7B Base；名称与描述均标清规格边界。
- 第一代ChatGLM-6B独立保存28层与二维位置编码配置。既有chatglm ID明确仍是ChatGLM3-6B，两者不互相替代。GLM-4固定9B Base，其8192 seq_length不与128K Chat混用。
- Ling/Ring官方卡确认1:7 MLA/Lightning混合与63B激活参数，不能只读kv_lora_rank就画成纯MLA。Falcon-H1是同层并行Attention/SSM，与Jamba串行交错不同。
- DeepSpeed-MoE为系统框架，variants为空，没有虚构层数或固定共享专家。GPT-4/4o/5 topology=unknown、status=limited且variants为空。
- Trinity模型卡398B与论文400B为取整口径；论文确认局部RoPE、全局NoPE、门控Attention及深度缩放Sandwich Norm。

## 验证

node --experimental-strip-types --test scripts/architecture-explorer-models.test.mjs：3项通过。覆盖89个精确请求名、94个唯一版本、35个唯一复用链接、全部机制ID、每条事实的来源关联、本地证据文件存在与SHA256一致，以及经典拓扑、首代GLM、框架与未披露模型边界。

## 目录逐项索引

|版本ID|名称|状态|复用ID|来源|
|---|---|---|---|---|
|transformer|Transformer|paper|transformer|[Attention Is All You Need](https://arxiv.org/abs/1706.03762)|
|bert|BERT · Base uncased|config|—|[官方配置 · 固定 revision](https://huggingface.co/google-bert/bert-base-uncased/blob/86b5e0934494bd15c9632b12f734a8a67f723594/config.json)|
|gpt1|GPT-1|config|—|[官方配置 · 固定 revision](https://huggingface.co/openai-community/openai-gpt/blob/1e0d4f3028acbffb47fe933cea64619c5ec1a002/config.json)|
|gpt2|GPT-2|config|gpt2|[GPT-2 技术报告](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)|
|t5|T5 · Base|config|—|[官方配置 · 固定 revision](https://huggingface.co/google-t5/t5-base/blob/a9723ea7f1b39c1eae772870f3b547bf6ef7e6c1/config.json)|
|gpt3|GPT-3|paper|—|[GPT-3 · 原论文或官方说明](https://arxiv.org/abs/2005.14165)|
|glm|GLM · 10B|config|—|[官方配置 · 固定 revision](https://huggingface.co/THUDM/glm-10b/blob/696788d4f82ac96b90823555f547d1e754839ff4/config.json)|
|switch-transformer|Switch Transformer · Base-8|config|—|[官方配置 · 固定 revision](https://huggingface.co/google/switch-base-8/blob/92fe2d22b024d9937146fe097ba3d3a7ba146e1b/config.json)|
|deepspeed-moe|DeepSpeed-MoE · 系统框架|paper|—|[DeepSpeed-MoE · 系统框架 · 原论文或官方说明](https://arxiv.org/abs/2201.05596)|
|deepseek-llm|DeepSeek LLM · 7B|config|—|[官方配置 · 固定 revision](https://huggingface.co/deepseek-ai/deepseek-llm-7b-base/blob/7683fea62db869066ddaff6a41d032262c490d4f/config.json)|
|chatglm|ChatGLM3 · 6B|config|chatglm|[ChatGLM 家族技术报告](https://arxiv.org/abs/2406.12793)|
|chatglm-6b|ChatGLM-6B · 第一代|config|—|[官方配置 · 固定 revision](https://huggingface.co/THUDM/chatglm-6b/blob/bf0f5cfb575eebebf9b655c5861177acfee03f16/config.json)|
|chatglm2|ChatGLM2 · 6B|config|—|[官方配置 · 固定 revision](https://huggingface.co/THUDM/chatglm2-6b/blob/d2e2d91789248536a747d9ce60642a336444186c/config.json)|
|gpt4|GPT-4|limited|—|[GPT-4 · 原论文或官方说明](https://arxiv.org/abs/2303.08774)|
|llama1|Llama 1 · 7B|paper|—|[Llama 1 · 7B · 原论文或官方说明](https://arxiv.org/abs/2302.13971)|
|llama2|Llama 2 · 7B / 70B|paper|—|[官方模型卡 · 固定 revision](https://huggingface.co/meta-llama/Llama-2-7b-hf/blob/01c7f73d771dfac7d292323805ebc428287df4f9/README.md)|
|mamba|Mamba · 2.8B|config|—|[官方配置 · 固定 revision](https://huggingface.co/state-spaces/mamba-2.8b/blob/e886be8192cbb383b01559a3877dfd5e6bfb3e55/config.json)|
|mistral7|Mistral 7B · v0.1|config|—|[官方配置 · 固定 revision](https://huggingface.co/mistralai/Mistral-7B-v0.1/blob/27d67f1b5f57dc0953326b2601d68371d40ea8da/config.json)|
|mixtral-8x7b|Mixtral 8×7B|config|—|[官方配置 · 固定 revision](https://huggingface.co/mistralai/Mixtral-8x7B-v0.1/blob/fc7ac94680e38d7348cfa806e51218e6273104b0/config.json)|
|qwen|Qwen · 7B|config|—|[官方配置 · 固定 revision](https://huggingface.co/Qwen/Qwen-7B/blob/ef3c5c9c57b252f3149c1408daf4d649ec8b6c85/config.json)|
|deepseek-moe|DeepSeekMoE · 16B|config|deepseek-moe|[DeepSeekMoE](https://arxiv.org/abs/2401.06066)|
|deepseek-v2|DeepSeek-V2|config|deepseek-v2|[DeepSeek-V2](https://arxiv.org/abs/2405.04434)|
|deepseek-v25|DeepSeek-V2.5|config|—|[官方配置 · 固定 revision](https://huggingface.co/deepseek-ai/DeepSeek-V2.5/blob/c85b5ede86f2a598af339624cac5723861e557ed/config.json)|
|deepseek-v3|DeepSeek-V3|config|deepseek-v3|[DeepSeek-V3](https://arxiv.org/abs/2412.19437)|
|gemma1|Gemma 1 · 7B|paper|—|[官方模型卡 · 固定 revision](https://huggingface.co/google/gemma-7b/blob/ff6768d9368919a1f025a54f9f5aa0ee591730bb/README.md)|
|gemma2|Gemma 2 · 9B|paper|—|[官方模型卡 · 固定 revision](https://huggingface.co/google/gemma-2-9b/blob/33c193028431c2fde6c6e51f29e6f17b60cbfac6/README.md)|
|glm4|GLM-4 · 9B Base|config|—|[官方配置 · 固定 revision](https://huggingface.co/THUDM/glm-4-9b/blob/8cd2b585357ba9e702647ac4e6fa4fafe5cc7bee/config.json)|
|gpt4o|GPT-4o|limited|—|[GPT-4o · 原论文或官方说明](https://arxiv.org/abs/2410.21276)|
|grok25|Grok 2 · 对照附件 Grok 2.5|config|—|[官方配置 · 固定 revision](https://huggingface.co/xai-org/grok-2/blob/daf4395a80ad177386cfe39641b64fc12b1d70ed/config.json)|
|jamba|Jamba · v0.1|config|—|[官方配置 · 固定 revision](https://huggingface.co/ai21labs/Jamba-v0.1/blob/9efd11575ba791d9e3d25d4c8b670e78506b2df7/config.json)|
|llama3|Llama 3 · 8B|implementation|llama3|[The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)|
|llama31|Llama 3.1 · 8B|paper|—|[官方模型卡 · 固定 revision](https://huggingface.co/meta-llama/Llama-3.1-8B/blob/d04e592bb4f6aa9cfee91e2e20afa771667e1d4b/README.md)|
|llama32|Llama 3.2 · 1B / Vision|paper|—|[官方模型卡 · 固定 revision](https://huggingface.co/meta-llama/Llama-3.2-1B/blob/4e20de362430cd3b72f300e6b0f18e50e7166e08/README.md)|
|llama33|Llama 3.3 · 70B Instruct|paper|—|[官方模型卡 · 固定 revision](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct/blob/6f6073b423013f6a7d4d9f39144961bfbfbc386b/README.md)|
|mamba2|Mamba-2 · 2.7B|config|—|[官方配置 · 固定 revision](https://huggingface.co/state-spaces/mamba2-2.7b/blob/99b226cc377d131cccc610ed4346db564f381f1e/config.json)|
|olmo1|OLMo 1 · 7B-0724|config|—|[官方配置 · 固定 revision](https://huggingface.co/allenai/OLMo-7B-0724-hf/blob/1ee306df318ee15bfe4a76ebd5c002b0105b1ab6/config.json)|
|olmo2|OLMo 2 · 7B-1124|config|—|[官方配置 · 固定 revision](https://huggingface.co/allenai/OLMo-2-1124-7B/blob/7df9a82518afdecae4e8c026b27adccc8c1f0032/config.json)|
|phi|Phi 系列 · Phi-3 mini 4K|config|—|[官方配置 · 固定 revision](https://huggingface.co/microsoft/Phi-3-mini-4k-instruct/blob/f39ac1d28e925b323eae81227eaba4464caced4e/config.json)|
|qwen15|Qwen1.5 · 7B Dense|config|—|[官方配置 · 固定 revision](https://huggingface.co/Qwen/Qwen1.5-7B/blob/831096e3a59a0789a541415da25ef195ceb802fe/config.json)|
|qwen15-moe|Qwen1.5 · MoE-A2.7B|config|—|[官方配置 · 固定 revision](https://huggingface.co/Qwen/Qwen1.5-MoE-A2.7B/blob/1a758c50ecb6350748b9ce0a99d2352fd9fc11c9/config.json)|
|qwen2|Qwen2 · 7B|config|—|[官方配置 · 固定 revision](https://huggingface.co/Qwen/Qwen2-7B/blob/453ed1575b739b5b03ce3758b23befdb0967f40e/config.json)|
|qwen25|Qwen2.5 · 7B|config|—|[官方配置 · 固定 revision](https://huggingface.co/Qwen/Qwen2.5-7B/blob/d149729398750b98c0af14eb82c78cfe92750796/config.json)|
|rwkv|RWKV · 6 World 1.6B|config|—|[官方配置 · 固定 revision](https://huggingface.co/RWKV/rwkv-6-world-1b6/blob/2c437f0b241b92da7c4f82f94ff5c4cff1f617e5/config.json)|
|sarvam|Sarvam 系列 · Sarvam-1|config|—|[官方配置 · 固定 revision](https://huggingface.co/sarvamai/sarvam-1/blob/e9607337286ddf496d4a2562b194e489dcf3feea/config.json)|
|deepseek-r1|DeepSeek-R1|config|deepseek-r1|[DeepSeek-R1](https://arxiv.org/abs/2501.12948)|
|deepseek-v31|DeepSeek-V3.1|config|—|[官方配置 · 固定 revision](https://huggingface.co/deepseek-ai/DeepSeek-V3.1/blob/c0781d039fb7a1ba2abc4add0bdc293e92d2b8db/config.json)|
|deepseek-v32|DeepSeek-V3.2|config|deepseek-v32|[DeepSeek-V3.2](https://arxiv.org/abs/2512.02556)|
|falcon-h1|Falcon-H1 · 1.5B Base|config|—|[官方配置 · 固定 revision](https://huggingface.co/tiiuae/Falcon-H1-1.5B-Base/blob/06d7330266253c20784f58b0a846dc09a9d12cee/config.json)|
|gemma3|Gemma 3 · 27B|implementation|gemma3|[Gemma 3](https://arxiv.org/abs/2503.19786)|
|gemma3n|Gemma 3n · E4B|implementation|gemma3n|[Gemma 3n 官方开发指南](https://developers.googleblog.com/en/introducing-gemma-3n-developer-guide/)|
|glm45|GLM-4.5|config|glm45|[GLM-4.5](https://arxiv.org/abs/2508.06471)|
|glm45-air|GLM-4.5-Air|config|—|[官方配置 · 固定 revision](https://huggingface.co/zai-org/GLM-4.5-Air/blob/a24ceef6ce4f3536971efe9b778bdaa1bab18daa/config.json)|
|glm46|GLM-4.6|config|—|[官方配置 · 固定 revision](https://huggingface.co/zai-org/GLM-4.6/blob/be72194883d968d7923a07e2f61681ea9a2826d1/config.json)|
|glm47|GLM-4.7|config|glm47|[GLM-4.7 官方模型卡](https://huggingface.co/zai-org/GLM-4.7)|
|gpt5|GPT-5|limited|—|[GPT-5 · 原论文或官方说明](https://openai.com/index/gpt-5-system-card/)|
|kimi-k2|Kimi K2|config|kimi-k2|[Kimi K2](https://arxiv.org/abs/2507.20534)|
|kimi-linear|Kimi Linear · 48B-A3B|config|kimi-linear|[Kimi Linear](https://arxiv.org/abs/2510.26692)|
|kimi-thinking|Kimi K2 Thinking|config|kimi-thinking|[Kimi K2 Thinking 官方模型卡](https://huggingface.co/moonshotai/Kimi-K2-Thinking)|
|llama4-maverick|Llama 4 · Maverick|implementation|llama4-maverick|[Llama 4 官方模型卡](https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md)|
|llama4-scout|Llama 4 · Scout|implementation|llama4-scout|[Llama 4 官方模型卡](https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md)|
|mimo|Xiaomi MiMo · 7B Base|config|—|[官方配置 · 固定 revision](https://huggingface.co/XiaomiMiMo/MiMo-7B-Base/blob/c47ff18753ada0c9e0c8c0dfe73233d75c4f77aa/config.json)|
|mimo-v2-flash|Xiaomi MiMo-V2-Flash|config|—|[官方配置 · 固定 revision](https://huggingface.co/XiaomiMiMo/MiMo-V2-Flash/blob/7bcd25152243a37043045e8196144c8b65e11494/config.json)|
|minimax-m1|MiniMax-M1|config|minimax-m1|[MiniMax-M1](https://arxiv.org/abs/2506.13585)|
|minimax-m2|MiniMax-M2|config|minimax-m2|[MiniMax-M2](https://arxiv.org/abs/2605.26494)|
|minimax-m21|MiniMax-M2.1|config|—|[官方配置 · 固定 revision](https://huggingface.co/MiniMaxAI/MiniMax-M2.1/blob/369ab97103ad5fa93f79081d1733529520d408fa/config.json)|
|minimax01|MiniMax-01 · Text-01|config|—|[官方配置 · 固定 revision](https://huggingface.co/MiniMaxAI/MiniMax-Text-01/blob/a7351bf2bee0e1253919d349f1ad304e6dac13e9/config.json)|
|mistral-large3|Mistral Large 3 · 675B|config|—|[官方配置 · 固定 revision](https://huggingface.co/mistralai/Mistral-Large-3-675B-Instruct-2512/blob/51330c9da67945183568346369a07be224e5e1b0/params.json)|
|mistral-small31|Mistral Small 3.1 · 24B|config|—|[官方配置 · 固定 revision](https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503/blob/6422280d08bb8453a133c022ef110d6fdef41559/config.json)|
|nemotron-h|Nemotron-H · 8B|config|—|[官方配置 · 固定 revision](https://huggingface.co/nvidia/Nemotron-H-8B-Base-8K/blob/94ea861e008c2dfced3e8e1302094024077aa04e/config.json)|
|nemotron-nano|Nemotron 3 · Nano|config|nemotron-nano|[Nemotron 3 Nano](https://arxiv.org/abs/2512.20848)|
|olmo3|OLMo 3 · 7B Think|config|—|[官方配置 · 固定 revision](https://huggingface.co/allenai/Olmo-3-7B-Think/blob/d97e442d7cc678210054dbcc9b440894d62c89a4/config.json)|
|gptoss120|gpt-oss · 120B|config|gptoss120|[gpt-oss Model Card](https://arxiv.org/abs/2508.10925)|
|gptoss20|gpt-oss · 20B|config|gptoss20|[gpt-oss Model Card](https://arxiv.org/abs/2508.10925)|
|qwen25-vl|Qwen2.5-VL · 7B|config|—|[官方配置 · 固定 revision](https://huggingface.co/Qwen/Qwen2.5-VL-7B-Instruct/blob/cc594898137f460bfe9f0759e9844b3ce807cfb5/config.json)|
|qwen3-dense|Qwen3 · 8B|config|qwen3-dense|[Qwen3](https://arxiv.org/abs/2505.09388)|
|qwen3-moe|Qwen3 · 235B-A22B|config|qwen3-moe|[Qwen3](https://arxiv.org/abs/2505.09388)|
|qwen3-next|Qwen3-Next · 80B-A3B|config|qwen3-next|[Qwen3-Next 官方发布](https://qwenlm.github.io/blog/qwen3_next/)|
|qwen3-vl|Qwen3-VL · 8B Instruct|config|—|[官方配置 · 固定 revision](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct/blob/0c351dd01ed87e9c1b53cbc748cba10e6187ff3b/config.json)|
|smollm3|SmolLM3 · 3B|config|—|[官方配置 · 固定 revision](https://huggingface.co/HuggingFaceTB/SmolLM3-3B/blob/a07cc9a04f16550a088caea529712d1d335b0ac1/config.json)|
|gemma4-dense|Gemma 4 · 31B Dense|config|gemma4-dense|[Gemma 4](https://arxiv.org/abs/2607.02770)|
|gemma4-moe|Gemma 4 · 26B-A4B|config|gemma4-moe|[Gemma 4](https://arxiv.org/abs/2607.02770)|
|glm5|GLM-5|config|glm5|[GLM-5](https://arxiv.org/abs/2602.15763)|
|kimi-k25|Kimi K2.5|config|kimi-k25|[Kimi K2.5](https://arxiv.org/abs/2602.02276)|
|ling25|Ling 2.5 · 1T|config|—|[官方配置 · 固定 revision](https://huggingface.co/inclusionAI/Ling-2.5-1T/blob/9c9d569b9183743eadee7f5ff13c15526fd0c751/config.json)|
|minimax-m25|MiniMax-M2.5|config|minimax-m25|[MiniMax-M2.5 官方模型卡](https://huggingface.co/MiniMaxAI/MiniMax-M2.5)|
|nanbeige41|Nanbeige 4.1 · 3B|config|—|[官方配置 · 固定 revision](https://huggingface.co/Nanbeige/Nanbeige4.1-3B/blob/9c4555c37921c0982af8fffeee1e0a6e6b953c4f/config.json)|
|nemotron-super|Nemotron 3 · Super|config|nemotron-super|[Nemotron 3 Super](https://arxiv.org/abs/2604.12374)|
|qwen3-coder-next|Qwen3-Coder-Next|config|qwen3-coder-next|[Qwen3-Coder-Next 官方发布](https://qwen.ai/blog?id=qwen3-coder-next)|
|qwen35-dense|Qwen3.5 · 27B Dense|config|qwen35-dense|[Qwen3.5 官方模型卡](https://huggingface.co/Qwen/Qwen3.5-27B)|
|qwen35-moe|Qwen3.5 · 397B-A17B|config|qwen35-moe|[Qwen3.5 官方模型卡](https://huggingface.co/Qwen/Qwen3.5-397B-A17B)|
|ring25|Ring 2.5 · 1T|config|—|[官方配置 · 固定 revision](https://huggingface.co/inclusionAI/Ring-2.5-1T/blob/3461a277cce382c664f619569f5e7d4bcb23efd1/config.json)|
|step35-flash|Step 3.5 Flash|config|—|[官方配置 · 固定 revision](https://huggingface.co/stepfun-ai/Step-3.5-Flash/blob/ab446a3de5e171ea341227e24bb1f090e1b771f7/config.json)|
|tiny-aya|Tiny Aya · Base|limited|—|[官方模型卡 · 固定 revision](https://huggingface.co/CohereLabs/tiny-aya-base/blob/d62ac17e241c871fc52e9a95d7b0e2615189d7d5/README.md)|
|trinity-large|Arcee Trinity Large · Preview|config|—|[官方配置 · 固定 revision](https://huggingface.co/arcee-ai/Trinity-Large-Preview/blob/fe24811cce621d64a499aa22f6718c99d2fbee2d/config.json)|
