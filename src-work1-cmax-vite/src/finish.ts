import * as T from 'three'

// Analytic softboxes in camera space. Width of the reflected lobe follows
// the surface finish; the die-cast edges catch the narrower strip lights.
const light={value:1}
const warmth={value:0}
export function lighting(lux:number,room:number) {
  light.value=.69+Math.sqrt(lux/500)*.48
  warmth.value=room
}

export function surface(metal:number,rough:number) {
  return new T.ShaderMaterial({
    vertexColors:true,uniforms:{light,warmth,metal:{value:metal},rough:{value:rough}},
    vertexShader:`
      varying vec3 norm,eye,base;
      varying vec2 mm;
      varying float bevel;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        norm=normalMatrix*normal;
        eye=-mv.xyz;
        base=color;
        mm=position.xy;
        float nz2=normal.z*normal.z;
        bevel=4.*nz2*(1.-nz2);
        gl_Position=projectionMatrix*mv;
      }
    `,
    fragmentShader:`
      varying vec3 norm,eye,base;
      varying vec2 mm;
      varying float bevel;
      uniform float metal,rough,light,warmth;
      float strip(float p,float w) {
        return 1.-smoothstep(w*.1,w,abs(p));
      }
      void main() {
        vec3 N=normalize(norm), V=normalize(eye), R=reflect(-V,N);
        vec2 p=-eye.xy/max(650.,eye.z)*4.;
        float facing=max(dot(N,V),0.);
        float fresnel=pow(1.-min(1.,facing),3.);
        float key=smoothstep(-.45,1.08,p.y-.41*p.x+.17);
        float diff=.18+.54*max(0.,dot(N,vec3(-.48,.66,.58)))+
          .31*max(0.,dot(N,vec3(.82,.42,.38)))+.075*N.y;
        vec3 reflected=vec3(.072+.24*key);
        float soft=strip(R.y-.21*R.x-.14+.48*p.y-.19*p.x,.44+rough);
        reflected+=vec3(.78,.83,.88)*(soft*.38+.61*key);
        reflected+=vec3(1.,.99,.96)*strip(R.x+R.y*.32+.72,.09+rough*.82)*1.36;
        reflected+=vec3(.73,.85,1.)*strip(R.y+.78,.047+rough*.51)*.72;
        reflected+=vec3(.87,.91,.95)*strip(R.x-.63,.04+rough*.41)*.73;
        reflected+=vec3(1.7,1.62,1.52)*strip(R.y-.58,.03+rough*.27);
        reflected*=.265+.87*key;
        // A slim softbox grazes chamfered edges without whitening the flat faces.
        float rim=strip(R.y-.36*R.x-.61+.16*p.x,.16+rough*.32);
        reflected+=vec3(.83,.93,1.)*bevel*metal*(.36+1.34*rim)*(.55+.45*key);
        vec3 albedo=base*diff*(1.-metal*.64);
        vec3 spec=mix(vec3(.009),base,metal)*reflected;
        vec3 result=albedo+spec+fresnel*.034*reflected;
        result*=mix(vec3(.99,1.,1.02),vec3(1.12,.96,.83),warmth)*light;
        result=result/(1.+.35*result);
        float grain=fract(52.982*fract(dot(floor(mm*3.1),vec2(.06711,.00584))))-.5;
        result*=1.+grain*.145*rough;
        gl_FragColor=vec4(result,1.);
        #include <colorspace_fragment>
      }
    `
  })
}
