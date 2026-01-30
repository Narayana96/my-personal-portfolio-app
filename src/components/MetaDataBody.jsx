import React from 'react'
import metadata from '../data/metadata'
import './MetaDataBody.css'

const MetaDataBody = () => {
  return (
    <table className='metadata-container'>
        <tbody className='metedata-grid'>
          {
            Object.entries(metadata).map(
              ([key, value]) => (
                <tr key={key} className='metadata-row'>
                  <td className='metadata-label'>{key}:</td>
                  <td className='metadata-value'>{value}</td>
                </tr>
              )
            )
          }
        </tbody>
    </table>
  )
}

export default MetaDataBody
