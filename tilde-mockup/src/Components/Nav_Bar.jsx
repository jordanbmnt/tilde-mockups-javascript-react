
import { Tooltip, IconButton,  } from '@mui/material';
import DeleteIcon from '@mui/material/Icon';


function Nav() {
    return (
      <div className="Nav-Bar">
        <div className="Nav-Option, Profile">
            {/* Profile Icon */}
        </div>
        <div className="Nav-Option">
        <Tooltip title="Delete" placement="right">
            <IconButton>
                <DeleteIcon />
            </IconButton>
        </Tooltip>
            {/* Board */}
        </div>
        <div className="Nav-Option">
            {/* Actions */}
        </div>
        <div className="Nav-Option">
            {/* Dashboard */}
        </div>
        <div className="Nav-Option">
            {/* Review Performance */}
        </div>
        <div className="Nav-Option">
            {/* Hesk */}
        </div>
        <div className="Nav-Option">
            {/* Umuzi */}
        </div>
      </div>
    );
  }

  export default Nav;