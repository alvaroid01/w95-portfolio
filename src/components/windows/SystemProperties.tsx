import React, { useState } from 'react';
import { Checkbox, GroupBox, NumberInput, Tab, TabBody, Tabs, Window, WindowContent, WindowHeader } from 'react95';

const SystemProperties = () => {
    const [state, setState] = useState({
        activeTab: 0,
    });

    const handleChange = (value: number, event: React.MouseEvent<HTMLButtonElement>) => {
        console.log({ value, event });
        setState({ activeTab: value });
    };

    const { activeTab } = state;

    const info = {
        System: 'Microsoft Windows 95',
        'CPU Cores': navigator.hardwareConcurrency || 'Unknown',
        'RAM (Approx GB)': (navigator as any).deviceMemory || 'Unknown',
        Platform: navigator.platform,
        'Screen Resolution': `${screen.width}x${screen.height}`,
        'Online Status': navigator.onLine ? 'Online' : 'Offline',
    };
    console.log(navigator);
    return (
        <>
            <Tabs value={activeTab} onChange={handleChange}>
                <Tab value={0}>About</Tab>

                <Tab value={1}>Projects</Tab>
                <Tab value={2}>Skills</Tab>
            </Tabs>
            <TabBody style={{ height: 'auto', width: 500 }}>
                {activeTab === 0 && (
                    <div>
                        {Object.entries(info).map(item => {
                            return (
                                <>
                                    <div className='aboutitemTitle'>{item[0]}:</div>
                                    <div className='aboutitemSubtitle'>{item[1]}</div>
                                </>
                            );
                        })}
                    </div>
                )}
                {activeTab === 1 && (
                    <div>
                        {Object.entries(info).map(item => {
                            return (
                                <>
                                    <div className='aboutitemTitle'>{item[0]}:</div>
                                    <div className='aboutitemSubtitle'>{item[1]}</div>
                                </>
                            );
                        })}
                    </div>
                )}
                {activeTab === 2 && <div>{JSON.stringify(navigator.usb)}</div>}
            </TabBody>
        </>
    );
};

export default SystemProperties;
