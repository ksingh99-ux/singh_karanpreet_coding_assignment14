"use strict";(Array.isArray(globalThis.webpackChunksingh_karanpreet_coding_assignment14)?globalThis.webpackChunksingh_karanpreet_coding_assignment14:globalThis.webpackChunksingh_karanpreet_coding_assignment14=[]).push([[103],{"./src/components/Text/Text.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__),__webpack_require__.d(__webpack_exports__,{Default:()=>Default,Disabled:()=>Disabled,__namedExportsOrder:()=>__namedExportsOrder,default:()=>Text_stories});var styled_components_browser_esm=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),jsx_runtime=__webpack_require__("./node_modules/react/jsx-runtime.js");const StyledText=styled_components_browser_esm.Ay.p`
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  color: ${props=>props.$disabled?"#666666":"#222222"};
  cursor: ${props=>props.$disabled?"not-allowed":"default"};
  margin: 0;
  padding: 8px;
  font-size: 16px;
  line-height: 1.5;

  @media (max-width: 600px) {
    font-size: 14px;
  }
`,Text=({text="This is some text",backgroundColor="#ffffff",disabled=!1})=>(0,jsx_runtime.jsx)(StyledText,{$backgroundColor:backgroundColor,$disabled:disabled,children:text});Text.__docgenInfo={description:"",methods:[],displayName:"Text",props:{text:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'This is some text'",computed:!1}},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#ffffff'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const Text_stories={title:"Components/Text",component:Text,tags:["autodocs"],argTypes:{backgroundColor:{control:"color"}}},Default={args:{text:"This is some text"}},Disabled={args:{text:"Disabled text",disabled:!0}},__namedExportsOrder=["Default","Disabled"];Default.parameters={...Default.parameters,docs:{...Default.parameters?.docs,source:{originalSource:"{\n  args: {\n    text: 'This is some text'\n  }\n}",...Default.parameters?.docs?.source}}},Disabled.parameters={...Disabled.parameters,docs:{...Disabled.parameters?.docs,source:{originalSource:"{\n  args: {\n    text: 'Disabled text',\n    disabled: true\n  }\n}",...Disabled.parameters?.docs?.source}}}}}]);
//# sourceMappingURL=components-Text-Text-stories.b88db0ca.iframe.bundle.js.map