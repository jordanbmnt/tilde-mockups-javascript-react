import {
  User,
  Presentation,
  ChartLine,
  UserGear,
  Gauge,
  Hand,
  Atom,
} from "phosphor-react";
import { Tooltip, IconButton, Link } from "@mui/material";

function NavBar() {
  return (
    <div className='Nav-Bar'>
      <div className='Nav-Option, Profile'>
        <User size={32} color='white' />
      </div>
      <Link href='/' className='Nav-Option'>
        <Tooltip title='My Board' placement='right'>
          <IconButton>
            <Presentation color='white' />
          </IconButton>
        </Tooltip>
      </Link>
      <Link href="/actions" className='Nav-Option'>
        <Tooltip title='Actions' placement='right'>
          <IconButton>
            <ChartLine color='white' />
          </IconButton>
        </Tooltip>
      </Link>
      <div className='Nav-Option'>
        <Tooltip title='Dashboard' placement='right'>
          <IconButton>
            <UserGear color='white' />
          </IconButton>
        </Tooltip>
      </div>
      <div className='Nav-Option'>
        <Tooltip title='Review Performance' placement='right'>
          <IconButton>
            <Gauge color='white' />
          </IconButton>
        </Tooltip>
      </div>
      <div className='Nav-Option'>
        <Tooltip title='Hesk' placement='right'>
          <IconButton>
            <Hand color='white' />
          </IconButton>
        </Tooltip>
      </div>
      <div className='Nav-Option'>
        <Tooltip title='Umuzi' placement='right'>
          <IconButton>
            <Atom color='white' />
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
}

export default NavBar;
