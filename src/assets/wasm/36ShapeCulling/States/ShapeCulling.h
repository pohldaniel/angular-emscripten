#pragma once

#include <States/StateMachine.h>

#include <WebGPU/WgpData.h>
#include <WebGPU/WgpBuffer.h>
#include <WebGPU/WgpModel.h>

#include <Shape/Shape.h>

#include <octree/Octree.h>
#include <scene/SceneNode.h>
#include <scene/ShapeNode.h>
#include "Camera.h"
#include "TrackBall.h"

#define CULLING                 "struct VertexInput {                                                                       \n \
                                     @location(0) position: vec3f,                                                          \n \
                                     @location(1) texcoord: vec2f,                                                          \n \
                                     @location(2) normal: vec3f                                                             \n \
                                };                                                                                          \n \
                                                                                                                            \n \
                                                                                                                            \n \
                                struct VertexOutput {                                                                       \n \
                                     @builtin(position) position: vec4f,                                                    \n \
                                     @location(1) texcoord: vec2f,                                                          \n \
                                     @location(2) normal: vec3f,                                                            \n \
                                     @location(3) color: vec4f                                                              \n \
                                };                                                                                          \n \
                                                                                                                            \n \
                                struct Uniforms {                                                                           \n \
                                     projection: mat4x4<f32>,                                                               \n \
                                     view: mat4x4<f32>,                                                                     \n \
                                     env: mat4x4<f32>,                                                                      \n \
                                     model: mat4x4<f32>,                                                                    \n \
                                     normal: mat4x4<f32>,                                                                   \n \
                                     color: vec4<f32>,                                                                      \n \
                                     camPos: vec3<f32>,                                                                     \n \
                                     lightVP: mat4x4<f32>,                                                                  \n \
                                     shadow: mat4x4<f32>,                                                                   \n \
                                     lightPos: vec3<f32>                                                                    \n \
                                }                                                                                           \n \
                                                                                                                            \n \
                                @group(0) @binding(0) var<uniform> uniforms : Uniforms;                                     \n \
                                @group(0) @binding(1) var<storage, read> modelMatrices : array<mat4x4<f32>>;                \n \
                                                                                                                            \n \
                                                                                                                            \n \
                                @vertex                                                                                     \n \
                                fn vs_main(in : VertexInput, @builtin(instance_index) instanceIdx : u32) -> VertexOutput {  \n \
                                     let model = modelMatrices[instanceIdx];                                                \n \
                                     var out: VertexOutput;                                                                 \n \
                                     out.position = uniforms.projection * uniforms.view * model * vec4f(in.position, 1.0);  \n \
                                     out.normal = (model * vec4f(in.normal, 0.0)).xyz;                                      \n \
                                     out.texcoord = in.texcoord;                                                            \n \
                                     out.color = uniforms.color;                                                            \n \
                                     return out;                                                                            \n \
                                }                                                                                           \n \
                                                                                                                            \n \
                                @fragment                                                                                   \n \
                                fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {                                    \n \
                                     return vec4f(in.normal, 1.0);                                                          \n \
                                }"

#define OCCLUDER                 "struct VertexInput {                                                                                  \n \
                                      @location(0) position: vec3f,                                                                     \n \
                                      @location(1) texcoord: vec2f,                                                                     \n \
                                      @location(2) normal: vec3f                                                                        \n \
                                  };                                                                                                    \n \
                                                                                                                                        \n \
                                  struct Uniforms {                                                                                     \n \
                                      projection: mat4x4<f32>,                                                                          \n \
                                      view: mat4x4<f32>,                                                                                \n \
                                      env: mat4x4<f32>,                                                                                 \n \
                                      model: mat4x4<f32>,                                                                               \n \
                                      normal: mat4x4<f32>,                                                                              \n \
                                      color: vec4<f32>,                                                                                 \n \
                                      camPos: vec3<f32>,                                                                                \n \
                                      lightVP: mat4x4<f32>,                                                                             \n \
                                      shadow: mat4x4<f32>,                                                                              \n \
                                      lightPos: vec3<f32>                                                                               \n \
                                  }                                                                                                     \n \
                                                                                                                                        \n \
                                  @group(0) @binding(0) var<uniform> uniforms: Uniforms;                                                \n \
                                  @group(0) @binding(1) var<storage, read> modelMatrices : array<mat4x4<f32>>;                          \n \
                                                                                                                                        \n \
                                  @vertex                                                                                               \n \
                                  fn vs_main(in: VertexInput, @builtin(instance_index) instanceIdx: u32) -> @builtin(position) vec4f {  \n \
                                      let model = modelMatrices[instanceIdx];                                                           \n \
                                      return uniforms.projection * uniforms.view * model * vec4f(in.position, 1.0);                     \n \
                                  }"

class ShapeCulling : public State {

public:

	ShapeCulling(StateMachine& machine);
	~ShapeCulling();

	void fixedUpdate() override;
	void update() override;
	void render() override;

    void OnDraw(const WGPUCommandEncoder& commandEncoder, const WGPURenderPassDescriptor& renderPassDescriptor);
	void OnPostDraw();

	void OnMouseMotion(const Event::MouseMoveEvent& event) override;
	void OnScroll(const Event::MouseWheelEvent& event) override;
	void OnMouseButtonDown(const Event::MouseButtonEvent& event) override;
	void OnMouseButtonUp(const Event::MouseButtonEvent& event) override;
	void OnKeyDown(const Event::KeyboardEvent& event) override;
	void OnKeyUp(const Event::KeyboardEvent& event) override;
	void resize(int deltaW, int deltaH) override;

private:

	void renderUi(const WGPURenderPassEncoder& renderPassEncoder);

	bool m_initUi = true;
	bool m_drawUi = true;
	bool m_overview = false;
	bool m_debugTree = false;
	bool m_useOcclusion = true;
	bool m_useCulling = true;

	Camera m_camera;
	Uniforms m_uniforms;

	TrackBall m_trackball;
	Shape m_sphere, m_cube, m_jem, m_cylinder, m_cone, m_torus, m_dice, m_quad;

	SceneNode* m_scene;
	Octree* m_octree;
	Frustum m_frustum;
	glm::mat4 m_view;
	std::vector<glm::mat4> m_instances;

	WgpBuffer m_uniformBuffer, m_storageBuffer;
	std::vector<WgpModel> m_wgpModels;
	WGPUBindGroup m_bindGroup;
};