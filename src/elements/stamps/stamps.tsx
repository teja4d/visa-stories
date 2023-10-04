import React from 'react';
import styles from './stamps.module.css';
import classNames from 'classnames';

type Props = {
  type:'approved'|'rejected';
}

function Stamps({type}: Props) {

  return (
    <div className={styles.stampContainer}>
      {type==='approved' && <span className={classNames(styles.stamp,styles.isApproved)} >Approved</span>}
      {type==='rejected' && <span className={classNames(styles.stamp,styles.isRejected)} >Rejected</span>}
    </div>
  )
}

export default Stamps;