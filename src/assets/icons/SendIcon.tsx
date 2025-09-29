import React from 'react'

interface IconProps {
  className?: string
  fill?: string
}

const SendIcon: React.FC<IconProps> = ({ className = "w-6 h-6", fill = "currentColor" }) => (
  <svg className={className} fill={fill} viewBox="0 0 24 24">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
  </svg>
)

export default SendIcon
