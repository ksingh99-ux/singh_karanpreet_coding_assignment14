"use strict";(Array.isArray(globalThis.webpackChunksingh_karanpreet_coding_assignment14)?globalThis.webpackChunksingh_karanpreet_coding_assignment14:globalThis.webpackChunksingh_karanpreet_coding_assignment14=[]).push([[623],{"./src/components/Table/Table.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__),__webpack_require__.d(__webpack_exports__,{Default:()=>Default,Disabled:()=>Disabled,__namedExportsOrder:()=>__namedExportsOrder,default:()=>Table_stories});var styled_components_browser_esm=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),jsx_runtime=__webpack_require__("./node_modules/react/jsx-runtime.js");const Wrapper=styled_components_browser_esm.Ay.div`
  width: 100%;
  overflow-x: auto;
`,StyledTable=styled_components_browser_esm.Ay.table`
  width: 100%;
  border-collapse: collapse;
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  color: ${props=>props.$disabled?"#666666":"#222222"};
  cursor: ${props=>props.$disabled?"not-allowed":"default"};
  font-size: 16px;

  @media (max-width: 600px) {
    font-size: 12px;
  }
`,Table=({children,backgroundColor="#ffffff",disabled=!1})=>(0,jsx_runtime.jsx)(Wrapper,{children:(0,jsx_runtime.jsx)(StyledTable,{$backgroundColor:backgroundColor,$disabled:disabled,children})});Table.__docgenInfo={description:"",methods:[],displayName:"Table",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#ffffff'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};var TableHeader=__webpack_require__("./src/components/TableHeader/TableHeader.tsx"),TableRow=__webpack_require__("./src/components/TableRow/TableRow.tsx"),TableFooter=__webpack_require__("./src/components/TableFooter/TableFooter.tsx");const Table_stories={title:"Components/Table/Table",component:Table,tags:["autodocs"],argTypes:{backgroundColor:{control:"color"}}},renderTable=args=>(0,jsx_runtime.jsxs)(Table,{...args,children:[(0,jsx_runtime.jsx)(TableHeader.A,{columns:["Name","Age","City"],disabled:args.disabled}),(0,jsx_runtime.jsxs)("tbody",{children:[(0,jsx_runtime.jsx)(TableRow.H,{cells:["Karan","22","Winnipeg"],disabled:args.disabled}),(0,jsx_runtime.jsx)(TableRow.H,{cells:["Alex","25","Toronto"],disabled:args.disabled})]}),(0,jsx_runtime.jsx)(TableFooter.G,{text:"2 people",colSpan:3,disabled:args.disabled})]}),Default={args:{disabled:!1},render:renderTable},Disabled={args:{disabled:!0},render:renderTable},__namedExportsOrder=["Default","Disabled"];Default.parameters={...Default.parameters,docs:{...Default.parameters?.docs,source:{originalSource:"{\n  args: {\n    disabled: false\n  },\n  render: renderTable\n}",...Default.parameters?.docs?.source}}},Disabled.parameters={...Disabled.parameters,docs:{...Disabled.parameters?.docs,source:{originalSource:"{\n  args: {\n    disabled: true\n  },\n  render: renderTable\n}",...Disabled.parameters?.docs?.source}}}},"./src/components/TableCell/TableCell.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var styled_components__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/jsx-runtime.js");const StyledTd=styled_components__WEBPACK_IMPORTED_MODULE_0__.Ay.td`
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  color: ${props=>props.$disabled?"#666666":"#222222"};
  cursor: ${props=>props.$disabled?"not-allowed":"default"};
  padding: 10px;
  border: 1px solid #dddddd;

  @media (max-width: 600px) {
    padding: 6px;
  }
`,TableCell=({text="Cell text",backgroundColor="#ffffff",disabled=!1})=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(StyledTd,{$backgroundColor:backgroundColor,$disabled:disabled,children:text});TableCell.__docgenInfo={description:"",methods:[],displayName:"TableCell",props:{text:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Cell text'",computed:!1}},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#ffffff'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}},__webpack_require__.d(__webpack_exports__,["n",0,TableCell])},"./src/components/TableFooter/TableFooter.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var styled_components__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/jsx-runtime.js");const StyledTd=styled_components__WEBPACK_IMPORTED_MODULE_0__.Ay.td`
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  color: ${props=>props.$disabled?"#666666":"#222222"};
  cursor: ${props=>props.$disabled?"not-allowed":"default"};
  padding: 10px;
  font-weight: bold;
  border: 1px solid #dddddd;

  @media (max-width: 600px) {
    padding: 6px;
  }
`,TableFooter=({text="Table footer",colSpan=3,backgroundColor="#eeeeee",disabled=!1})=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("tfoot",{children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("tr",{children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(StyledTd,{colSpan,$backgroundColor:backgroundColor,$disabled:disabled,children:text})})});TableFooter.__docgenInfo={description:"",methods:[],displayName:"TableFooter",props:{text:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Table footer'",computed:!1}},colSpan:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"3",computed:!1}},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#eeeeee'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}},__webpack_require__.d(__webpack_exports__,["G",0,TableFooter])},"./src/components/TableHeader/TableHeader.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var styled_components__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/jsx-runtime.js");const StyledTh=styled_components__WEBPACK_IMPORTED_MODULE_0__.Ay.th`
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  color: ${props=>props.$disabled?"#666666":"#ffffff"};
  cursor: ${props=>props.$disabled?"not-allowed":"pointer"};
  padding: 10px;
  text-align: left;
  border: 1px solid #dddddd;

  @media (max-width: 600px) {
    padding: 6px;
  }
`,TableHeader=({columns=["Name","Age","City"],backgroundColor="#1976d2",disabled=!1})=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("thead",{children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("tr",{children:columns.map(column=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(StyledTh,{$backgroundColor:backgroundColor,$disabled:disabled,children:column},column))})});TableHeader.__docgenInfo={description:"",methods:[],displayName:"TableHeader",props:{columns:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"",defaultValue:{value:"['Name', 'Age', 'City']",computed:!1}},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#1976d2'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}},__webpack_require__.d(__webpack_exports__,["A",0,TableHeader])},"./src/components/TableRow/TableRow.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{H:()=>TableRow});var styled_components_browser_esm=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),TableCell=__webpack_require__("./src/components/TableCell/TableCell.tsx"),jsx_runtime=__webpack_require__("./node_modules/react/jsx-runtime.js");const StyledTr=styled_components_browser_esm.Ay.tr`
  background-color: ${props=>props.$disabled?"#cccccc":props.$backgroundColor};
  cursor: ${props=>props.$disabled?"not-allowed":"default"};
`,TableRow=({cells=["Karan","22","Winnipeg"],backgroundColor="#ffffff",disabled=!1})=>(0,jsx_runtime.jsx)(StyledTr,{$backgroundColor:backgroundColor,$disabled:disabled,children:cells.map((cell,index)=>(0,jsx_runtime.jsx)(TableCell.n,{text:cell,backgroundColor,disabled},index))});TableRow.__docgenInfo={description:"",methods:[],displayName:"TableRow",props:{cells:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"",defaultValue:{value:"['Karan', '22', 'Winnipeg']",computed:!1}},backgroundColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#ffffff'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}}}}]);
//# sourceMappingURL=components-Table-Table-stories.4e188bb5.iframe.bundle.js.map