precision mediump float;
/** @resolution */
uniform vec2 u_resolution;
/** @label Spacing @default 24 @range 8, 64 */
uniform float u_spacing;
/** @label Dot Radius @default 1.1 @range 0.5, 4 */
uniform float u_radius;
/** @label Dot Color @color @default #D6D6DE */
uniform vec3 u_dot;
/** @label Ground @color @default #FFFFFF */
uniform vec3 u_bg;
void main() {
  vec2 p = mod(gl_FragCoord.xy, u_spacing) - u_spacing * 0.5;
  float d = length(p);
  float a = 1.0 - smoothstep(u_radius - 0.5, u_radius + 0.5, d);
  gl_FragColor = vec4(mix(u_bg, u_dot, a), 1.0);
}