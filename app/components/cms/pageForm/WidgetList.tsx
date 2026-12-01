import React from 'react'
interface Widget {
  _id?: string;
  type: string;
  data: Record<string, any>;
  sortOrder: number;
}

const WidgetList = ({ widgets }: { widgets: Widget[] }) => {

  return (
    <div className='p-10 bg-cms-grey rounded-lg flex flex-col gap-5'>
      {Array.isArray(widgets) && widgets.length === 0 && [1,2,3].map((item, index) => (
        <div key={index+1} className='p-10 bg-slate-300 rounded-lg animate-pulse'></div>
      ))}
      {widgets && widgets.map((widget, index) => (
        <div key={index+1} className='p-10'></div>
      ))}
    </div>
  )
}

export default WidgetList