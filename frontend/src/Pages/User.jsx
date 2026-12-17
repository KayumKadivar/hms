import React from 'react'
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Card,
  Descriptions,
  Form,
  Input,
  Modal,
  Popconfirm,
  Space,
  Table,
  Tooltip,
  Typography,
  message,
} from 'antd';


const { Title } = Typography;

const User = () => {


  const columns = [
   {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 70,
    },
    {
      title : 'User Name ',
      dataIndex: 'username',
      key:'username',
    },
    {
      title: 'Role',
      dataIndex:'role',
      key:'role',
    },
    {
      title : 'Branch',
      dataIndex:'branch',
      key:'branch',
    },
    {
      title : 'Action',
      dataIndex:'action',
      key:'action',
       width: 80
    }

  ]

  return (
    <>
      <div className='flex items-center justify-between mb-4'>
          <Title level={3} className="!m-0">
            User
          </Title>
          <Button type= "primary" icon={<PlusOutlined/>}>
            Create User
          </Button>
      </div>

      <Table 
      rowKey="id"
      size='small'
      bordered
      columns={columns}
      //  loading={loadingList}
        // pagination={branches.length > 10 ? { pageSize: 10, showSizeChanger: true } : false}
      />
    </>
  )
}

export default User;