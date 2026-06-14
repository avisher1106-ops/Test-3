import { useState } from 'react'
import {
  AppBar, Box, Button, Divider, Drawer, IconButton,
  List, ListItem, ListItemButton, ListItemText, Toolbar, Typography,
} from '@mui/material'
import GroupsIcon from '@mui/icons-material/Groups'
import MenuIcon from '@mui/icons-material/Menu'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/',         label: 'בית' },
  { to: '/meetings', label: 'פגישות' },
  { to: '/add',      label: 'פגישה חדשה' },
  { to: '/about',    label: 'אודות' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <>
      <AppBar position="sticky" elevation={1}>
        <Toolbar>
          {/* המבורגר ראשון בـJSX = צד ימין בـRTL */}
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { xs: 'flex', md: 'none' }, ml: 1 }}
          >
            <MenuIcon />
          </IconButton>

          <GroupsIcon sx={{ mx: 1, display: { xs: 'none', sm: 'flex' } }} />
          <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1 }}>
            מנהל פגישות
          </Typography>

          {/* Desktop nav */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {links.map(({ to, label }) => (
              <Button
                key={to}
                color="inherit"
                component={Link}
                to={to}
                sx={{
                  fontWeight: pathname === to ? 700 : 400,
                  borderBottom: pathname === to ? '2px solid white' : '2px solid transparent',
                  borderRadius: 0,
                  px: 1.5,
                }}
              >
                {label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Drawer — anchor="left" בـRTL נפתח מצד ימין */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 250 } }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5,
          bgcolor: 'primary.main', color: 'white', minHeight: 64 }}>
          <GroupsIcon />
          <Typography variant="h6" fontWeight={700}>מנהל פגישות</Typography>
        </Box>
        <Divider />
        <List sx={{ pt: 1 }}>
          {links.map(({ to, label }) => (
            <ListItem key={to} disablePadding>
              <ListItemButton
                component={Link}
                to={to}
                selected={pathname === to}
                onClick={() => setDrawerOpen(false)}
                sx={{
                  borderLeft: pathname === to ? '4px solid' : '4px solid transparent',
                  borderColor: pathname === to ? 'primary.main' : 'transparent',
                  '&.Mui-selected': {
                    bgcolor: 'primary.50',
                    color: 'primary.main',
                  },
                }}
              >
                <ListItemText
                  primary={label}
                  primaryTypographyProps={{ fontWeight: pathname === to ? 700 : 400 }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  )
}
