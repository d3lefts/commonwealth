import {modelEvidence} from "./decision-record.mjs";
import {downloadModel} from "./decision-record-ui.mjs";
import {versionAt} from "./commonwealth-legislative-stress.mjs";
document.getElementById("cw-rule-model-export").addEventListener("click",()=>downloadModel(modelEvidence("rule",{version:versionAt(document.getElementById("cw-stress-date").value)})));
