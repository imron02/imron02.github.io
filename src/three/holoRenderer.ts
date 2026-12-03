import type { BufferGeometry, Matrix4, Vector3 } from "three";

const vertexHeader = `#version 300 es
precision highp float;
#define varying out
#define texture2D texture
layout(location = 0) in vec3 position;
layout(location = 1) in vec3 normal;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 cameraPosition;
`;

const fragmentHeader = `#version 300 es
precision highp float;
#define varying in
#define texture2D texture
#define gl_FragColor fragmentColor
out vec4 fragmentColor;
uniform vec3 cameraPosition;
`;

export function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: true });
  return gl ? setupRenderer(gl) : undefined;
}

function setupRenderer(gl: WebGL2RenderingContext) {
  const resources: Array<() => void> = [];
  const own = <Resource>(resource: Resource | null, destroy: (resource: Resource) => void) => {
    if (!resource) throw new Error("Unable to allocate HoloCore WebGL resources");
    resources.push(() => destroy(resource));
    return resource;
  };

  function compile(type: number, source: string) {
    const shader = own(gl.createShader(type), (value) => gl.deleteShader(value));
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || "HoloCore shader compilation failed");
    }
    return shader;
  }

  function program(vertex: string, fragment: string) {
    const linked = own(gl.createProgram(), (value) => gl.deleteProgram(value));
    gl.attachShader(linked, compile(gl.VERTEX_SHADER, vertexHeader + vertex));
    gl.attachShader(linked, compile(gl.FRAGMENT_SHADER, fragmentHeader + fragment));
    gl.linkProgram(linked);
    if (!gl.getProgramParameter(linked, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(linked) || "HoloCore shader linking failed");
    }

    const locations = new Map<string, WebGLUniformLocation | null>();
    function uniform(name: string) {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(linked, name));
      return locations.get(name) ?? null;
    }

    return {
      use: () => gl.useProgram(linked),
      scalar: (name: string, value: number) => gl.uniform1f(uniform(name), value),
      vector: (name: string, x: number, y: number, z: number) =>
        gl.uniform3f(uniform(name), x, y, z),
      sampler: (name: string, unit: number) => gl.uniform1i(uniform(name), unit),
      transform(model: Matrix4, view: Matrix4, projection: Matrix4, camera: Vector3) {
        gl.uniformMatrix4fv(uniform("modelMatrix"), false, model.elements);
        gl.uniformMatrix4fv(uniform("viewMatrix"), false, view.elements);
        gl.uniformMatrix4fv(uniform("projectionMatrix"), false, projection.elements);
        gl.uniform3f(uniform("cameraPosition"), camera.x, camera.y, camera.z);
      },
    };
  }

  function buffer(target: number, data: ArrayBufferView) {
    const value = own(gl.createBuffer(), (item) => gl.deleteBuffer(item));
    gl.bindBuffer(target, value);
    gl.bufferData(target, data, gl.STATIC_DRAW);
  }

  function geometry(source: BufferGeometry) {
    const vao = own(gl.createVertexArray(), (value) => gl.deleteVertexArray(value));
    gl.bindVertexArray(vao);
    for (const [location, name] of ["position", "normal"].entries()) {
      const attribute = source.getAttribute(name);
      if (!attribute) continue;
      buffer(gl.ARRAY_BUFFER, attribute.array);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
    }
    const index = source.getIndex();
    if (index) buffer(gl.ELEMENT_ARRAY_BUFFER, index.array);
    gl.bindVertexArray(null);

    return (mode: number, count = index?.count ?? source.getAttribute("position").count) => {
      gl.bindVertexArray(vao);
      if (index) gl.drawElements(mode, count, gl.UNSIGNED_SHORT, 0);
      else gl.drawArrays(mode, 0, count);
    };
  }

  function texture(source: HTMLCanvasElement, unit: number) {
    const value = own(gl.createTexture(), (item) => gl.deleteTexture(item));
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, value);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  return {
    gl,
    program,
    geometry,
    texture,
    dispose() {
      while (resources.length) resources.pop()?.();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
