import React from 'react';
import styles from './stamps.module.css';
import classNames from 'classnames';

type Props = {
  type:'approved'|'rejected';
  date?:string;
}

function Stamps({type,date}: Props) {

  return (
    <div className={styles.stampContainer}>
      {type==='approved' && <span className={classNames(styles.stamp,styles.isApproved)} >Approved<div className={styles.date}>{date}</div></span>}
      {type==='rejected' && <span className={classNames(styles.stamp,styles.isRejected)} >Rejected <div className={styles.date}>{date}</div></span>}
    </div>
  )
}

export default Stamps;