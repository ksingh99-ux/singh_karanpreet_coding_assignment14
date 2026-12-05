"use strict";(Array.isArray(globalThis.webpackChunksingh_karanpreet_coding_assignment14)?globalThis.webpackChunksingh_karanpreet_coding_assignment14:globalThis.webpackChunksingh_karanpreet_coding_assignment14=[]).push([[407],{"./src/components/HeroImage/HeroImage.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__),__webpack_require__.d(__webpack_exports__,{Default:()=>Default,Disabled:()=>Disabled,__namedExportsOrder:()=>__namedExportsOrder,default:()=>HeroImage_stories});var styled_components_browser_esm=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),placeholder=__webpack_require__("./src/components/placeholder.ts"),jsx_runtime=__webpack_require__("./node_modules/react/jsx-runtime.js");const StyledHero=styled_components_browser_esm.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-sizing: border-box;
  min-height: 300px;
  padding: 40px 20px;
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  background-image: ${props=>props.$disabled?"none":'url("'+props.$imageUrl+'")'};
  background-size: cover;
  background-position: center;
  color: ${props=>props.$disabled?"#666666":"#ffffff"};
  cursor: ${props=>props.$disabled?"not-allowed":"default"};

  h2 {
    margin: 0 0 10px 0;
    font-size: 40px;
  }

  p {
    margin: 0;
    font-size: 20px;
  }

  @media (max-width: 600px) {
    min-height: 200px;

    h2 {
      font-size: 26px;
    }

    p {
      font-size: 16px;
    }
  }
`,HeroImage=({title="Welcome to the UI Garden",text="A small library of react components",imageUrl=placeholder.j,backgroundColor="#1976d2",disabled=!1})=>(0,jsx_runtime.jsxs)(StyledHero,{"data-testid":"hero-image",$backgroundColor:backgroundColor,$disabled:disabled,$imageUrl:imageUrl,children:[(0,jsx_runtime.jsx)("h2",{children:title}),(0,jsx_runtime.jsx)("p",{children:text})]});HeroImage.__docgenInfo={description:"",methods:[],displayName:"HeroImage",props:{title:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Welcome to the UI Garden'",computed:!1}},text:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'A small library of react components'",computed:!1}},imageUrl:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'data:image/svg+xml;utf8,' + encodeURIComponent(svg)",computed:!1}},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#1976d2'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const HeroImage_stories={title:"Components/HeroImage",component:HeroImage,tags:["autodocs"],argTypes:{backgroundColor:{control:"color"}}},Default={args:{title:"Welcome to the UI Garden",text:"A small library of react components"}},Disabled={args:{title:"Disabled Hero",text:"This hero is disabled",disabled:!0}},__namedExportsOrder=["Default","Disabled"];Default.parameters={...Default.parameters,docs:{...Default.parameters?.docs,source:{originalSource:"{\n  args: {\n    title: 'Welcome to the UI Garden',\n    text: 'A small library of react components'\n  }\n}",...Default.parameters?.docs?.source}}},Disabled.parameters={...Disabled.parameters,docs:{...Disabled.parameters?.docs,source:{originalSource:"{\n  args: {\n    title: 'Disabled Hero',\n    text: 'This hero is disabled',\n    disabled: true\n  }\n}",...Disabled.parameters?.docs?.source}}}},"./src/components/placeholder.ts"(__unused_webpack_module,__webpack_exports__,__webpack_require__){const placeholderImage="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250"><rect width="100%" height="100%" fill="#1565c0"/></svg>');__webpack_require__.d(__webpack_exports__,["j",0,placeholderImage])}}]);
//# sourceMappingURL=components-HeroImage-HeroImage-stories.6d622b4e.iframe.bundle.js.map