"use strict";(Array.isArray(globalThis.webpackChunksingh_karanpreet_coding_assignment14)?globalThis.webpackChunksingh_karanpreet_coding_assignment14:globalThis.webpackChunksingh_karanpreet_coding_assignment14=[]).push([[513],{"./src/components/Card/Card.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__),__webpack_require__.d(__webpack_exports__,{Default:()=>Default,Disabled:()=>Disabled,__namedExportsOrder:()=>__namedExportsOrder,default:()=>Card_stories});var styled_components_browser_esm=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),placeholder=__webpack_require__("./src/components/placeholder.ts"),jsx_runtime=__webpack_require__("./node_modules/react/jsx-runtime.js");const StyledCard=styled_components_browser_esm.Ay.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 320px;
  overflow: hidden;
  border: 1px solid #dddddd;
  border-radius: 8px;
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  color: ${props=>props.$disabled?"#666666":"#222222"};
  cursor: ${props=>props.$disabled?"not-allowed":"default"};

  img {
    display: block;
    width: 100%;
    opacity: ${props=>props.$disabled?.5:1};
    filter: ${props=>props.$disabled?"grayscale(100%)":"none"};
  }

  .card-body {
    padding: 16px;
  }

  h3 {
    margin: 0 0 8px 0;
  }

  p {
    margin: 0;
  }

  @media (max-width: 600px) {
    max-width: 100%;
  }
`,Card=({title="Card title",text="This is some card text.",imageUrl=placeholder.j,backgroundColor="#ffffff",disabled=!1})=>(0,jsx_runtime.jsxs)(StyledCard,{"data-testid":"card",$backgroundColor:backgroundColor,$disabled:disabled,children:[(0,jsx_runtime.jsx)("img",{src:imageUrl,alt:title}),(0,jsx_runtime.jsxs)("div",{className:"card-body",children:[(0,jsx_runtime.jsx)("h3",{children:title}),(0,jsx_runtime.jsx)("p",{children:text})]})]});Card.__docgenInfo={description:"",methods:[],displayName:"Card",props:{title:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Card title'",computed:!1}},text:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'This is some card text.'",computed:!1}},imageUrl:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'data:image/svg+xml;utf8,' + encodeURIComponent(svg)",computed:!1}},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#ffffff'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const Card_stories={title:"Components/Card",component:Card,tags:["autodocs"],argTypes:{backgroundColor:{control:"color"}}},Default={args:{title:"Card title",text:"This is some card text."}},Disabled={args:{title:"Disabled card",text:"This card is disabled.",disabled:!0}},__namedExportsOrder=["Default","Disabled"];Default.parameters={...Default.parameters,docs:{...Default.parameters?.docs,source:{originalSource:"{\n  args: {\n    title: 'Card title',\n    text: 'This is some card text.'\n  }\n}",...Default.parameters?.docs?.source}}},Disabled.parameters={...Disabled.parameters,docs:{...Disabled.parameters?.docs,source:{originalSource:"{\n  args: {\n    title: 'Disabled card',\n    text: 'This card is disabled.',\n    disabled: true\n  }\n}",...Disabled.parameters?.docs?.source}}}},"./src/components/placeholder.ts"(__unused_webpack_module,__webpack_exports__,__webpack_require__){const placeholderImage="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250"><rect width="100%" height="100%" fill="#1565c0"/></svg>');__webpack_require__.d(__webpack_exports__,["j",0,placeholderImage])}}]);
//# sourceMappingURL=components-Card-Card-stories.dbbc4995.iframe.bundle.js.map