import {Routes} from '@angular/router';
import {authGuard} from './guard/auth.guard';
import {ImguiComponent} from './pages/imgui/imgui.component';
import {OpenGLComponent} from './pages/open-gl/open-gl.component';
import {CubeComponent} from './pages/cube/cube.component';
import {TriangleComponent} from './pages/triangle/triangle.component';
import {ShapeComponent} from './pages/shape/shape.component';
import {WireframeComponent} from './pages/webgpu/wireframe/wireframe.component';
import {SpecularityComponent} from './pages/webgpu/specularity/specularity.component';
import {ComputeComponent} from './pages/webgpu/compute/compute.component';
import {NormalMapComponent} from './pages/webgpu/normal-map/normal-map.component';
import {MSDFFontComponent} from './pages/webgpu/msdf-font/msdf-font.component';
import {InstancedCubeComponent} from './pages/webgpu/instanced-cube/instanced-cube.component';
import {ImageBasedLightingComponent} from './pages/webgpu/image-based-lighting/image-based-lighting.component';
import {ShadowMappingComponent} from './pages/webgpu/shadow-mapping/shadow-mapping.component';
import {SkinnedMeshComponent} from './pages/webgpu/skinned-mesh/skinned-mesh.component';
import {ComputeParticleLogoComponent} from './pages/webgpu/compute-particle-logo/compute-particle-logo.component';
import {PrimitivePickingComponent} from './pages/webgpu/primitive-picking/primitive-picking.component';
import {StencilMaskComponent} from './pages/webgpu/stencil-mask/stencil-mask.component';
import {DeferredRenderingComponent} from './pages/webgpu/deferred-rendering/deferred-rendering.component';
import {VolumeRenderingComponent} from './pages/webgpu/volume-rendering/volume-rendering.component';
import {OcclusionQueryComponent} from './pages/webgpu/occlusion-query/occlusion-query.component';
import {VideoDecodeComponent} from './pages/webgpu/video-decode/video-decode.component';
import {RenderBundlesComponent} from './pages/webgpu/render-bundles/render-bundles.component';
import {NuklearUiComponent} from './pages/webgpu/nuklear-ui/nuklear-ui.component';
import {AudioDecodeComponent} from './pages/webgpu/audio-decode/audio-decode.component';
import {CubesComponent} from './pages/webgpu/cubes/cubes.component';
import {IsometricComponent} from './pages/webgpu/isometric/isometric.component';
import {MenuComponent} from './pages/webgpu/menu/menu.component';
import {ControllerComponent} from './pages/webgpu/controller/controller.component';
import {HDRBloomComponent} from './pages/webgpu/hdr-bloom/hdr-bloom.component';
import {ABufferComponent} from './pages/webgpu/abuffer/abuffer.component';
import {ComputeParticleEasingComponent} from './pages/webgpu/compute-particle-easing/compute-particle-easing.component';
import {PristineGridComponent} from './pages/webgpu/pristine-grid/pristine-grid.component';
import {WireframeOverlayComponent} from './pages/webgpu/wireframe-overlay/wireframe-overlay.component';
import {VolumetricTextureComponent} from './pages/webgpu/volumetric-texture/volumetric-texture.component';
import {ShapeCullingComponent} from './pages/webgpu/shape-culling/shape-culling.component';
import {AnimationCullingComponent} from './pages/webgpu/animation-culling/animation-culling.component';
import {KinematicCharacterComponent} from './pages/webgpu/kinematic-character/kinematic-character.component';
import {NavigationComponent} from './pages/webgpu/navigation/navigation.component';

export const routes: Routes = [
  { path: 'imgui', 
    component: ImguiComponent,
    canActivate: [authGuard],
    data : {showSidebar: true},
  },  
  { path: 'open-gl', 
    component: OpenGLComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'cube', 
    component: CubeComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'triangle', 
    component: TriangleComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'shape', 
    component: ShapeComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/wireframe', 
    component: WireframeComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  }, 
  { path: 'webgpu/specularity', 
    component: SpecularityComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/compute', 
    component: ComputeComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/normal-map', 
    component: NormalMapComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/msdf-font', 
    component: MSDFFontComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/instanced-cube', 
    component: InstancedCubeComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/ibl', 
    component: ImageBasedLightingComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/shadow-mapping', 
    component: ShadowMappingComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/skinned-mesh', 
    component: SkinnedMeshComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/cpl', 
    component: ComputeParticleLogoComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/primitive-picking', 
    component: PrimitivePickingComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/stencil-mask', 
    component: StencilMaskComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/deferred-rendering', 
    component: DeferredRenderingComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/volume-rendering', 
    component: VolumeRenderingComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/occlusion-query', 
    component: OcclusionQueryComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/video-decode', 
    component: VideoDecodeComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/render-bundles', 
    component: RenderBundlesComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/nuklear-ui', 
    component: NuklearUiComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/audio-decode', 
    component: AudioDecodeComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/video-decode', 
    component: VideoDecodeComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/cubes', 
    component: CubesComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/isometric', 
    component: IsometricComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/menu', 
    component: MenuComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/controller', 
    component: ControllerComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/hdr-bloom', 
    component: HDRBloomComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/abuffer', 
    component: ABufferComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/cpe', 
    component: ComputeParticleEasingComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/pristine-grid', 
    component: PristineGridComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/wireframe-overlay', 
    component: WireframeOverlayComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/volumetric-texture', 
    component: VolumetricTextureComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/shape-culling', 
    component: ShapeCullingComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/animation-culling', 
    component: AnimationCullingComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/kinematic-character', 
    component: KinematicCharacterComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  { path: 'webgpu/navigation', 
    component: NavigationComponent,
    canActivate: [authGuard],
    data : {showSidebar: true}
  },
  {
    path: '**',
    redirectTo: 'webgpu/navigation'
  } 
];