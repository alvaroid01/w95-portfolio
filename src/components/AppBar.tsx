import { MenuList, MenuListItem, Separator, Button, Toolbar, AppBar, TextInput } from 'react95';
import logoIMG from '../assets/w95.ico';
import { useState } from 'react';

const AppBarUI = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <AppBar style={{ position: 'unset' }}>
                <Toolbar style={{ justifyContent: 'space-between' }}>
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                        <Button onClick={() => setOpen(!open)} active={open} style={{ fontWeight: 'bold' }}>
                            <img src={logoIMG} alt='react95 logo' style={{ height: '30px', marginRight: 4 }} />
                            Start
                        </Button>
                        {open && (
                            <MenuList
                                style={{
                                    position: 'absolute',
                                    left: '0',
                                    bottom: '100%',
                                }}
                                onClick={() => setOpen(false)}
                            >
                                <MenuListItem>
                                    <span role='img' aria-label='👨‍💻'>
                                        👨‍💻
                                    </span>
                                    Profile
                                </MenuListItem>
                                <MenuListItem>
                                    <span role='img' aria-label='📁'>
                                        📁
                                    </span>
                                    My account
                                </MenuListItem>
                                <Separator />
                                <MenuListItem disabled>
                                    <span role='img' aria-label='🔙'>
                                        🔙
                                    </span>
                                    Logout
                                </MenuListItem>
                            </MenuList>
                        )}
                    </div>

                    <TextInput placeholder='Search...' width={150} />
                </Toolbar>
            </AppBar>
        </div>
    );
};
export default AppBarUI;
