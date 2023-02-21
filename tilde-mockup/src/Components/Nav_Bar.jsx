import { User, Presentation, ChartLine, UserGear, Gauge, Hand, Atom } from "phosphor-react";
import { Tooltip, IconButton,  } from '@mui/material';


function Nav() {
    return (
      <div className="Nav-Bar">
        <div className="Nav-Option, Profile">
            <User size={32}/>
            {/* Profile Icon */}
        </div>
        <div className="Nav-Option">
            <Tooltip title="My Board" placement="right">
                <IconButton>
                    <Presentation color="black" />
                </IconButton>
            </Tooltip>
            {/* Board */}
        </div>
        <div className="Nav-Option">
            <Tooltip title="Actions" placement="right">
                <IconButton>
                    <ChartLine color="black" />
                </IconButton>
            </Tooltip>
            {/* Actions */}
        </div>
        <div className="Nav-Option">
            <Tooltip title="Dashboard" placement="right">
                <IconButton>
                    <UserGear color="black" />
                </IconButton>
            </Tooltip>
            {/* Dashboard */}
        </div>
        <div className="Nav-Option">
            <Tooltip title="Review Performance" placement="right">
                <IconButton>
                    <Gauge color="black" />
                </IconButton>
            </Tooltip>
            {/* Review Performance */}
        </div>
        <div className="Nav-Option">
            <Tooltip title="Hesk" placement="right">
                <IconButton>
                    <Hand color="black" />
                </IconButton>
            </Tooltip>
            {/* Hesk */}
        </div>
        <div className="Nav-Option">
            <Tooltip title="Umuzi" placement="right">
                <IconButton>
                    <Atom color="black" />
                </IconButton>
            </Tooltip>
            {/* Umuzi */}
        </div>
      </div>
    );
  }

  export default Nav;