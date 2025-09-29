import React from 'react';
import { InstructionsProps } from '../../types';
import styles from './Instructions.module.css';

export const Instructions: React.FC<InstructionsProps> = ({
  className = '',
}) => {
  return (
    <div className={`${styles.instructions} ${className}`}>
      <h3>操作方法:</h3>
      <p>キーボードのキーまたはマウスでピアノを演奏できます。</p>
      <p>自動演奏は、曲を選択して「再生」ボタンをクリックしてください。</p>
      <p>自動演奏を停止するには「停止」ボタンをクリックしてください。</p>
    </div>
  );
};