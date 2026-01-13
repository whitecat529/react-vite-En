import { Fab, Tooltip, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
export default function Add_Label({ctx}){
  return(
    <Box>
      <input
        type="file"
        id="fileInput"
        className="hidden"
        onChange={()=>ctx.dispatch({type:'add_book'})}
      />

      {/* 固定右下角的 MUI 悬浮按钮 */}
      <Tooltip title="添加一本书">
        <label htmlFor="fileInput">
            <Fab
           aria-label="add"
           component="span"
           sx={{
             position: "fixed",
             bottom: 18,
             right: 18,
             width: 50,
             height: 50,

             backgroundColor: "#d359e3e8",

             boxShadow:
               "0 4px 14px rgba(0,0,0,0.2), 0 0 10px rgba(211,47,47,0.2)",
             transition: "all 0.25s ease-in-out",
             "&:hover": {
               transform: "scale(1.08)",
               backgroundColor: "#fff5f5",
             },
           }}
         >
          <AddIcon sx={{ fontSize: 40 }} />
         </Fab>
        </label>
      </Tooltip>
    </Box>
  )
}
