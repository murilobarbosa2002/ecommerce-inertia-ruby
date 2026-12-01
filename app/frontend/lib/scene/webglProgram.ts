export interface SceneUniforms {
  resolution: WebGLUniformLocation | null;
  time: WebGLUniformLocation | null;
  pointer: WebGLUniformLocation | null;
  dark: WebGLUniformLocation | null;
  mix: WebGLUniformLocation | null;
}

export interface SceneProgram {
  program: WebGLProgram;
  uniforms: SceneUniforms;
}

function compile(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader: WebGLShader | null = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

export function createSceneProgram(
  gl: WebGL2RenderingContext,
  vertexSource: string,
  fragmentSource: string,
): SceneProgram | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram() as WebGLProgram | null;
  if (!vertex || !fragment || !program) return null;

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);

  return {
    program,
    uniforms: {
      resolution: gl.getUniformLocation(program, "uRes"),
      time: gl.getUniformLocation(program, "uT"),
      pointer: gl.getUniformLocation(program, "uM"),
      dark: gl.getUniformLocation(program, "uDark"),
      mix: gl.getUniformLocation(program, "uMix"),
    },
  };
}
