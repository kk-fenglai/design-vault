# 图片 → 网格(实验路径,默认不走)

2026-10-23 实测结论:**免费的图片转 3D 目前不能当成品网格用**,只能当「比例参考」。默认重建一律走 recipes.md 的代码配方;只有用户明确要求、并且接受下面的限制时才用。

## 实测结果(用户电脑没有 NVIDIA 显卡,只能用 Hugging Face 在线服务)

| 服务 | 匿名可用 | 质量 | 许可 |
|---|---|---|---|
| codemaker2015/TripoSR(社区副本,CPU) | ✅ 约 100 秒/张 | 低:猫照片 35 分、低多边形狗 45 分、街机 15 分(背景和主体同色时被抠掉) | MIT |
| trellis-community/TRELLIS(ZeroGPU) | ❌ 匿名配额每天约 2–4 GPU 分钟,一次调用就用完 | 未测出(需要 HF token 再试) | MIT |
| tencent/Hunyuan3D-2 / 2.1 | ❌ 报错或超出匿名单次上限 | — | 腾讯社区许可:**欧盟、英国、韩国不可用**,不要用 |
| stabilityai/stable-fast-3d | ❌ 接口需要会话状态,失败也扣配额 | — | Stability 社区许可(年收入 < 100 万美元免费) |

TripoSR 的网格换成风格卡材质并减面到 4k 三角后,像一团软黏土,表面坑洼,**不是干净的低多边形**。

## 允许的用法:比例参考

照片 → TripoSR → 减面到约 4k 三角 → 在 viewer 里和代码重建的主体叠在一起看轮廓和比例(头身比、坐姿高度),**不进最终 hero.js**。

```python
# 在 scratchpad 建 venv 后 pip install gradio_client trimesh fast_simplification
from gradio_client import Client, handle_file
c = Client("codemaker2015/TripoSR")   # 个人社区副本,随时可能下线
pre = c.predict(handle_file("ref.jpg"), True, 0.85, api_name="/preprocess")   # 去背景、主体占比
obj_path, glb_path = c.predict(handle_file(pre), 256, api_name="/generate")   # CPU 约 100 秒
import trimesh
trimesh.load(glb_path, force='mesh').simplify_quadric_decimation(face_count=4000).export("ref-4k.glb")
```

参考图要选背景和主体反差大的,背景同色会被一起抠掉。

## 待验证:TRELLIS + HF token

用户有免费 Hugging Face 账号的 token(环境变量 `HF_TOKEN`)后可以再试 `trellis-community/TRELLIS`,接口(来自 view_api,未跑通):`/start_session` → `/preprocess_image(image)` → `/generate_and_extract_glb(image, multiimages, seed, ss_guidance_strength, ss_sampling_steps, slat_guidance_strength, slat_sampling_steps, multiimage_algo, mesh_simplify, texture_size)`。跑通并且质量够用后,再把结果和用法更新到这里。
