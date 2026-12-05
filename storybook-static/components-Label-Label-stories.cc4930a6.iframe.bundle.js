"use strict";(Array.isArray(globalThis.webpackChunksingh_karanpreet_coding_assignment14)?globalThis.webpackChunksingh_karanpreet_coding_assignment14:globalThis.webpackChunksingh_karanpreet_coding_assignment14=[]).push([[747],{"./src/components/Label/Label.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__),__webpack_require__.d(__webpack_exports__,{Default:()=>Default,Disabled:()=>Disabled,__namedExportsOrder:()=>__namedExportsOrder,default:()=>Label_stories});var styled_components_browser_esm=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),jsx_runtime=__webpack_require__("./node_modules/react/jsx-runtime.js");const StyledLabel=styled_components_browser_esm.Ay.label`
  display: inline-block;
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  color: ${props=>props.$disabled?"#666666":"#222222"};
  cursor: ${props=>props.$disabled?"not-allowed":"default"};
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 16px;

  @media (max-width: 600px) {
    display: block;
    font-size: 14px;
  }
`,Label=({text="Label text",backgroundColor="#e3f2fd",disabled=!1,htmlFor})=>(0,jsx_runtime.jsx)(StyledLabel,{$backgroundColor:backgroundColor,$disabled:disabled,htmlFor,children:text});Label.__docgenInfo={description:"",methods:[],displayName:"Label",props:{text:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Label text'",computed:!1}},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#e3f2fd'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},htmlFor:{required:!1,tsType:{name:"string"},description:""}}};const Label_stories={title:"Components/Label",component:Label,tags:["autodocs"],argTypes:{backgroundColor:{control:"color"}}},Default={args:{text:"Label text"}},Disabled={args:{text:"Disabled label",disabled:!0}},__namedExportsOrder=["Default","Disabled"];Default.parameters={...Default.parameters,docs:{...Default.parameters?.docs,source:{originalSource:"{\n  args: {\n    text: 'Label text'\n  }\n}",...Default.parameters?.docs?.source}}},Disabled.parameters={...Disabled.parameters,docs:{...Disabled.parameters?.docs,source:{originalSource:"{\n  args: {\n    text: 'Disabled label',\n    disabled: true\n  }\n}",...Disabled.parameters?.docs?.source}}}}}]);
//# sourceMappingURL=components-Label-Label-stories.cc4930a6.iframe.bundle.js.map